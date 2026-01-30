package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	_ "github.com/joho/godotenv/autoload"

	"autodraft-ipo/internal/storage"
	"autodraft-ipo/pkg/ner"
	"autodraft-ipo/pkg/search"
)

// Config holds application configuration
type Config struct {
	Port         string
	DataDir      string
	DownloadsDir string
	HFApiKey     string
	HFEndpoint   string
	HFModel      string
	ChromaURL    string
}

func loadConfig() *Config {
	// Debug print env vars
	// log.Printf("HF_API_KEY present: %v", os.Getenv("HF_API_KEY") != "")

	return &Config{
		Port:         getEnv("PORT", "8080"),
		DataDir:      getEnv("DATA_DIR", "./data"),
		DownloadsDir: getEnv("DOWNLOADS_DIR", "../downloads"),
		HFApiKey:     os.Getenv("HF_API_KEY"),
		HFEndpoint:   getEnv("HF_ENDPOINT", ""),
		HFModel:      getEnv("HF_NER_MODEL", "dslim/bert-base-NER"),
		ChromaURL:    getEnv("CHROMA_URL", "http://localhost:8000"),
	}
}

func getEnv(key, defaultVal string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return defaultVal
}

func main() {
	cfg := loadConfig()

	// Initialize Services
	nerService := ner.NewService(cfg.HFApiKey, cfg.HFModel)
	chromaClient := storage.NewChromaClient(cfg.ChromaURL, "drhp_chunks")
	searchService := search.NewService(chromaClient, cfg.HFApiKey)

	// Initialize router
	r := chi.NewRouter()

	// Middleware
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(middleware.Timeout(60 * time.Second))
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"http://localhost:3000", "http://localhost:5173"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	// Health check
	r.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		json.NewEncoder(w).Encode(map[string]string{
			"status": "healthy",
			"time":   time.Now().Format(time.RFC3339),
		})
	})

	// API routes
	r.Route("/api", func(r chi.Router) {
		// Schema & Metadata
		r.Get("/schema", handleGetSchema(cfg))
		r.Get("/categories", handleGetCategories(cfg))
		r.Get("/metadata", handleGetMetadata(cfg))

		// Search
		r.Post("/search", handleSearch(cfg, searchService))
		r.Get("/sections/{sectionId}/snippets", handleGetSnippets(cfg))

		// Transform
		// Transform
		r.Post("/transform", handleTransform(cfg, nerService))

		// Export
		r.Post("/export/docx", handleExportDocx(cfg))

		// Tagging
		r.Post("/tag/classify", handleClassify(cfg))
		r.Post("/tag/batch", handleBatchClassify(cfg))
		r.Get("/tag/status", handleTagStatus(cfg))

		// PDF Info
		r.Get("/pdf/info", handlePDFInfo(cfg))
		r.Get("/pdf/list", handleListPDFs(cfg))
	})

	log.Printf("🚀 AutoDraft IPO server starting on port %s", cfg.Port)
	log.Printf("📁 Data directory: %s", cfg.DataDir)
	log.Printf("📄 Downloads directory: %s", cfg.DownloadsDir)

	if err := http.ListenAndServe(":"+cfg.Port, r); err != nil {
		log.Fatal(err)
	}
}

// Handler implementations

func handleGetSchema(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		schemaPath := filepath.Join(cfg.DataDir, "master_schema.json")
		data, err := os.ReadFile(schemaPath)
		if err != nil {
			http.Error(w, "Schema not found", http.StatusNotFound)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write(data)
	}
}

func handleGetCategories(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		catPath := filepath.Join(cfg.DataDir, "industry_categories.json")
		data, err := os.ReadFile(catPath)
		if err != nil {
			http.Error(w, "Categories not found", http.StatusNotFound)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write(data)
	}
}

func handleGetMetadata(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		metaPath := filepath.Join(cfg.DataDir, "metadata.json")
		data, err := os.ReadFile(metaPath)
		if err != nil {
			// Return empty array if not yet created
			w.Header().Set("Content-Type", "application/json")
			w.Write([]byte("[]"))
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write(data)
	}
}

func handleSearch(cfg *Config, service *search.Service) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req struct {
			Query   string                 `json:"query"`
			Limit   int                    `json:"limit"`
			Filters map[string]interface{} `json:"filters"`
		}

		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, "Invalid request", http.StatusBadRequest)
			return
		}

		if req.Limit <= 0 {
			req.Limit = 10
		}

		results, err := service.Search(req.Query, req.Limit, req.Filters)
		if err != nil {
			log.Printf("Search Error: %v", err)
			http.Error(w, "Search failed: "+err.Error(), http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(results)
	}
}

func handleGetSnippets(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		sectionId := chi.URLParam(r, "sectionId")
		// TODO: Implement snippet retrieval
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{
			"section_id": sectionId,
			"snippets":   []interface{}{},
			"message":    "Snippets require indexing",
		})
	}
}

func handleTransform(cfg *Config, nerService *ner.Service) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req struct {
			Text string `json:"text"`
		}

		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, "Invalid request body", http.StatusBadRequest)
			return
		}

		if req.Text == "" {
			http.Error(w, "Text is required", http.StatusBadRequest)
			return
		}

		// Use NER service
		result, err := nerService.TransformToPlaceholders(req.Text)
		if err != nil {
			log.Printf("NER Error: %v", err)
			http.Error(w, "Error processing text: "+err.Error(), http.StatusInternalServerError)
			return
		}

		// Map to response format
		// api.ts expects: { original_text, transformed_text, entities: [] }
		// models.TransformedText matches mostly but we need to verify json tags

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(result)
	}
}

func handleExportDocx(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// TODO: Implement DOCX export
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{
			"status":  "not_implemented",
			"message": "Export coming soon",
		})
	}
}

func handleClassify(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// TODO: Implement single DRHP classification
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{
			"status":  "not_implemented",
			"message": "Classification requires HuggingFace setup",
		})
	}
}

func handleBatchClassify(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// TODO: Implement batch classification
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{
			"status":  "not_implemented",
			"message": "Batch classification requires HuggingFace setup",
		})
	}
}

func handleTagStatus(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		metaPath := filepath.Join(cfg.DataDir, "metadata.json")
		data, err := os.ReadFile(metaPath)
		if err != nil {
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(map[string]interface{}{
				"total":      0,
				"classified": 0,
				"indexed":    0,
			})
			return
		}

		var items []map[string]interface{}
		json.Unmarshal(data, &items)

		classified := 0
		indexed := 0
		for _, item := range items {
			if item["is_classified"] == true {
				classified++
			}
			if item["is_indexed"] == true {
				indexed++
			}
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total":      len(items),
			"classified": classified,
			"indexed":    indexed,
		})
	}
}

func handlePDFInfo(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		pdfPath := r.URL.Query().Get("path")
		if pdfPath == "" {
			http.Error(w, "path parameter required", http.StatusBadRequest)
			return
		}

		// TODO: Extract PDF info
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{
			"path":   pdfPath,
			"status": "info_extraction_pending",
		})
	}
}

func handleListPDFs(cfg *Config) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var pdfs []map[string]interface{}

		err := filepath.Walk(cfg.DownloadsDir, func(path string, info os.FileInfo, err error) error {
			if err != nil {
				return nil // Skip errors
			}
			if !info.IsDir() && filepath.Ext(path) == ".pdf" {
				pdfs = append(pdfs, map[string]interface{}{
					"path":      path,
					"file_name": info.Name(),
					"size":      info.Size(),
				})
			}
			return nil
		})

		if err != nil {
			http.Error(w, "Error listing PDFs", http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total": len(pdfs),
			"pdfs":  pdfs,
		})
	}
}
