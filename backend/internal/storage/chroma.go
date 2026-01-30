package storage

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"time"
)

type ChromaClient struct {
	BaseURL    string
	Collection string
	Client     *http.Client
}

type QueryResult struct {
	Ids       [][]string                 `json:"ids"`
	Distances [][]float64                `json:"distances"`
	Metadatas [][]map[string]interface{} `json:"metadatas"`
	Documents [][]string                 `json:"documents"`
}

func NewChromaClient(baseURL string, collectionName string) *ChromaClient {
	if baseURL == "" {
		baseURL = "http://localhost:8000"
	}
	return &ChromaClient{
		BaseURL:    baseURL,
		Collection: collectionName,
		Client:     &http.Client{Timeout: 30 * time.Second},
	}
}

// Query performs a nearest neighbor search
func (c *ChromaClient) Query(queryEmbeddings []float32, nResults int, filters map[string]interface{}) (*QueryResult, error) {
	// 1. Get Collection ID (cache this ideally, but for MVP fetch it)
	// Actually, standard Chroma API uses /api/v1/collections/{name}/query directly?
	// No, usually /api/v1/collections/{id}/query

	colID, err := c.getCollectionID()
	if err != nil {
		return nil, err
	}

	url := fmt.Sprintf("%s/api/v1/collections/%s/query", c.BaseURL, colID)

	payload := map[string]interface{}{
		"query_embeddings": []interface{}{queryEmbeddings}, // Batch of 1
		"n_results":        nResults,
	}

	if len(filters) > 0 {
		payload["where"] = filters
	}

	// Print payload for debug
	// jsonBytes, _ := json.Marshal(payload)
	// fmt.Println(string(jsonBytes))

	jsonPayload, _ := json.Marshal(payload)
	resp, err := c.Client.Post(url, "application/json", bytes.NewBuffer(jsonPayload))
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("chroma query error: %s", string(body))
	}

	var result QueryResult
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return &result, nil
}

func (c *ChromaClient) getCollectionID() (string, error) {
	url := fmt.Sprintf("%s/api/v1/collections/%s", c.BaseURL, c.Collection)
	resp, err := c.Client.Get(url)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		// Try creating? No, assuming indexing script created it.
		return "", fmt.Errorf("collection %s not found", c.Collection)
	}

	var col struct {
		ID string `json:"id"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&col); err != nil {
		return "", err
	}
	return col.ID, nil
}
