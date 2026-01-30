package search

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"time"

	"autodraft-ipo/internal/storage"
)

type Service struct {
	chroma       *storage.ChromaClient
	hfApiKey     string
	embeddingUrl string
	client       *http.Client
}

func NewService(chroma *storage.ChromaClient, apiKey string) *Service {
	return &Service{
		chroma:       chroma,
		hfApiKey:     apiKey,
		embeddingUrl: "https://router.huggingface.co/hf-inference/models/sentence-transformers/all-MiniLM-L6-v2",
		client:       &http.Client{Timeout: 30 * time.Second},
	}
}

type SearchResult struct {
	Text       string  `json:"text"`
	Score      float64 `json:"score"`
	Source     string  `json:"source"`
	ChunkIndex int     `json:"chunk_index"`
	Industry   string  `json:"industry"`
}

func (s *Service) Search(query string, limit int, filters map[string]interface{}) ([]SearchResult, error) {
	// 1. Get Embedding
	emb, err := s.getEmbedding(query)
	if err != nil {
		return nil, fmt.Errorf("embedding error: %w", err)
	}

	// 2. Query Chroma
	res, err := s.chroma.Query(emb, limit, filters)
	if err != nil {
		return nil, fmt.Errorf("chroma error: %w", err)
	}

	// 3. Map Results
	var results []SearchResult

	if len(res.Ids) > 0 {
		for i := 0; i < len(res.Ids[0]); i++ {
			// Chroma returns list of lists (batch)
			dist := res.Distances[0][i]
			meta := res.Metadatas[0][i]
			doc := res.Documents[0][i]

			// Convert distance to score (cosine distance > similarity)
			// Chroma usually: distance = 1 - cosine_similarity (if using cosine space)
			// Score = 1 - distance
			score := 1.0 - dist

			results = append(results, SearchResult{
				Text:       doc,
				Score:      score,
				Source:     fmt.Sprintf("%v", meta["source"]),
				ChunkIndex: int(meta["chunk_index"].(float64)), // JSON numbers are float64
				Industry:   fmt.Sprintf("%v", meta["industry"]),
			})
		}
	}

	return results, nil
}

func (s *Service) getEmbedding(text string) ([]float32, error) {
	payload := map[string]interface{}{
		"inputs": text,
	}
	jsonPayload, _ := json.Marshal(payload)

	req, err := http.NewRequest("POST", s.embeddingUrl, bytes.NewBuffer(jsonPayload))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+s.hfApiKey)
	req.Header.Set("Content-Type", "application/json")

	resp, err := s.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		body, _ := io.ReadAll(resp.Body)
		// Check for loading error
		if resp.StatusCode == 503 {
			// Retry once? logic omitted for brevity
		}
		return nil, fmt.Errorf("HF API Error: %s", string(body))
	}

	// Response is usually a list of floats (embedding) OR list of list (if batch)
	// For "feature-extraction", it returns directly the list [0.1, ...]

	var embedding []float32
	if err := json.NewDecoder(resp.Body).Decode(&embedding); err != nil {
		return nil, err
	}

	return embedding, nil
}
