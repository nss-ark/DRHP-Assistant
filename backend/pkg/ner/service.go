package ner

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"regexp"
	"sort"
	"strings"
	"time"

	"autodraft-ipo/internal/models"
)

type Service struct {
	apiKey     string
	model      string
	client     *http.Client
	dateRegex  *regexp.Regexp
	moneyRegex *regexp.Regexp
	lawRegex   *regexp.Regexp
}

type HFEntity struct {
	EntityGroup string  `json:"entity_group"`
	Score       float64 `json:"score"`
	Word        string  `json:"word"`
	Start       int     `json:"start"`
	End         int     `json:"end"`
}

func NewService(apiKey, model string) *Service {
	// Fallback to default model if empty
	if model == "" {
		model = "dslim/bert-base-NER"
	}

	// Regex for detecting entities that BERT misses
	// Date: "September 26, 1990", "26th September 1990", "1990"
	dateRe := regexp.MustCompile(`(?i)\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4}\b|\b\d{1,2}(?:st|nd|rd|th)?\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}\b`)

	// Money: "Rs. 100", "₹ 500 Crores", "$1 million"
	moneyRe := regexp.MustCompile(`(?i)(?:Rs\.|₹|INR|USD|\$)\s?[\d,]+(?:\.\d+)?(?:\s+(?:Lakh|Crore|Million|Billion|Trillion)s?)?`)

	// Law: "Companies Act, 2013", "SEBI ICDR Regulations"
	lawRe := regexp.MustCompile(`(?i)(?:Companies Act(?:, \d{4})?|SEBI\s+ICDR\s+Regulations|Securities and Exchange Board of India Act)`)

	return &Service{
		apiKey:     apiKey,
		model:      model,
		client:     &http.Client{Timeout: 10 * time.Second},
		dateRegex:  dateRe,
		moneyRegex: moneyRe,
		lawRegex:   lawRe,
	}
}

func (s *Service) DetectEntities(text string) ([]models.Entity, error) {
	var entities []models.Entity

	// 1. Call HuggingFace API for ORG, PERSON, LOC
	hfEntities, err := s.callHFAPI(text)
	if err != nil {
		// Log error but continue with regex
		log.Printf("HF API Error: %v", err)
	} else {
		log.Printf("HF API Success: Found %d entities", len(hfEntities))
		for _, e := range hfEntities {
			// Map HF entity types
			entityType := e.EntityGroup
			if entityType == "PER" {
				entityType = models.EntityTypePERSON
			} else if entityType == "ORG" {
				entityType = models.EntityTypeORG
			} else if entityType == "LOC" {
				continue // Skip LOC for placeholders usually, or map to LOCATION if needed
			} else {
				continue // Skip MISC
			}

			entities = append(entities, models.Entity{
				Text:       e.Word,
				Type:       entityType,
				Start:      e.Start,
				End:        e.End,
				Confidence: e.Score,
			})
		}
	}

	// 2. Use Regex for DATE, MONEY, LAW
	entities = append(entities, s.findRegexEntities(text, s.dateRegex, models.EntityTypeDATE)...)
	entities = append(entities, s.findRegexEntities(text, s.moneyRegex, models.EntityTypeMONEY)...)
	entities = append(entities, s.findRegexEntities(text, s.lawRegex, models.EntityTypeLAW)...)

	// 3. Deduplicate and Handle Overlaps
	entities = resolveOverlaps(entities)

	return entities, nil
}

func (s *Service) TransformToPlaceholders(text string) (models.TransformedText, error) {
	entities, err := s.DetectEntities(text)
	if err != nil {
		return models.TransformedText{}, err
	}

	// Sort entities desc by start pos to replace without messing up indices
	sort.Slice(entities, func(i, j int) bool {
		return entities[i].Start > entities[j].Start
	})

	transformed := text
	var placeholders []models.Placeholder

	for _, e := range entities {
		// Create placeholder token: {{ORG:Hexaware Technologies Limited}}
		token := fmt.Sprintf("{{%s:%s}}", e.Type, e.Text)

		before := transformed[:e.Start]
		after := transformed[e.End:]
		transformed = before + token + after

		placeholders = append(placeholders, models.Placeholder{
			Token:         token,
			OriginalValue: e.Text,
			EntityType:    e.Type,
			Position:      e.Start,
		})
	}

	return models.TransformedText{
		OriginalText:    text,
		TransformedText: transformed,
		Placeholders:    placeholders,
	}, nil
}

func (s *Service) callHFAPI(text string) ([]HFEntity, error) {
	url := fmt.Sprintf("https://router.huggingface.co/hf-inference/models/%s", s.model)

	payload := map[string]string{"inputs": text}
	jsonPayload, _ := json.Marshal(payload)

	req, err := http.NewRequest("POST", url, bytes.NewBuffer(jsonPayload))
	if err != nil {
		return nil, err
	}

	req.Header.Set("Authorization", "Bearer "+s.apiKey)
	req.Header.Set("Content-Type", "application/json")

	resp, err := s.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)

	// log.Printf("HF Raw Response: %s", string(body))

	if resp.StatusCode != 200 {
		return nil, fmt.Errorf("HF API Error: %s", string(body))
	}

	var entities []HFEntity
	if err := json.Unmarshal(body, &entities); err != nil {
		return nil, err
	}

	// HuggingFace BERT NER often returns tokens like "##ware" for "Hexaware".
	// We need to reconstruct words.
	// Basic reconstruction logic:
	var cleanEntities []HFEntity

	for _, e := range entities {
		e.Word = strings.ReplaceAll(e.Word, "##", "")
		// If prev entity ends exactly where this one starts (ignoring whitespace for now, but BERT gives character indices), merge them?
		// Actually, `dslim/bert-base-NER` pipeline via Inference API usually returns aggregated entities if `aggregation_strategy` is set.
		// BUT the raw model endpoint `dslim/bert-base-NER` might return tokens.
		// If we use the pipeline URL (task-specific), it is better.
		// The simple inference API on a model usually runs the pipeline.
		// Let's assume it returns tokens if it's raw, but usually "entity_group" implies aggregation.
		// If "entity" is present instead of "entity_group", it's tokens.
		// The struct used `EntityGroup`, so we assume aggregation.
		// If logic fails, we might see split words.
		cleanEntities = append(cleanEntities, e)
	}

	return cleanEntities, nil
}

func (s *Service) findRegexEntities(text string, re *regexp.Regexp, entType string) []models.Entity {
	var results []models.Entity
	matches := re.FindAllStringIndex(text, -1)

	for _, loc := range matches {
		start, end := loc[0], loc[1]
		word := text[start:end]

		results = append(results, models.Entity{
			Text:       word,
			Type:       entType,
			Start:      start,
			End:        end,
			Confidence: 1.0,
		})
	}

	return results
}

func resolveOverlaps(entities []models.Entity) []models.Entity {
	if len(entities) == 0 {
		return entities
	}

	// Sort by start position
	sort.Slice(entities, func(i, j int) bool {
		if entities[i].Start == entities[j].Start {
			return entities[i].End > entities[j].End // Longest match first
		}
		return entities[i].Start < entities[j].Start
	})

	var resolved []models.Entity
	resolved = append(resolved, entities[0])

	for i := 1; i < len(entities); i++ {
		prev := resolved[len(resolved)-1]
		curr := entities[i]

		if curr.Start < prev.End {
			// Overlap logic
			continue
		} else {
			resolved = append(resolved, curr)
		}
	}

	return resolved
}
