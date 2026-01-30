package models

import "time"

// DRHPMetadata represents the extracted metadata from a DRHP PDF
type DRHPMetadata struct {
	ID            string    `json:"id"`
	CompanyName   string    `json:"company_name"`
	Year          int       `json:"year"`
	FilePath      string    `json:"file_path"`
	FileName      string    `json:"file_name"`
	FileSize      int64     `json:"file_size"`
	
	// Industry Classification (4-tier)
	MacroSector   string    `json:"macro_sector"`
	Sector        string    `json:"sector"`
	Industry      string    `json:"industry"`
	SubIndustry   string    `json:"sub_industry,omitempty"`
	
	// Lead Managers
	LeadManagers  []string  `json:"lead_managers"`
	
	// Extracted Info
	CIN           string    `json:"cin,omitempty"`
	IncorpDate    string    `json:"incorp_date,omitempty"`
	RegOffice     string    `json:"registered_office,omitempty"`
	
	// Processing Status
	IsIndexed     bool      `json:"is_indexed"`
	IsClassified  bool      `json:"is_classified"`
	IndexedAt     time.Time `json:"indexed_at,omitempty"`
	ClassifiedAt  time.Time `json:"classified_at,omitempty"`
}

// Chunk represents a text chunk extracted from a DRHP section
type Chunk struct {
	ID            string            `json:"id"`
	DRHPId        string            `json:"drhp_id"`
	SectionID     string            `json:"section_id"`
	SectionTitle  string            `json:"section_title"`
	Text          string            `json:"text"`
	PageStart     int               `json:"page_start"`
	PageEnd       int               `json:"page_end"`
	Entities      []Entity          `json:"entities,omitempty"`
	Metadata      map[string]string `json:"metadata,omitempty"`
}

// Entity represents a named entity detected in text
type Entity struct {
	Text      string `json:"text"`       // "Zomato Limited"
	Type      string `json:"type"`       // ORG, MONEY, DATE, PERSON, LAW, PERCENT
	Start     int    `json:"start"`      // Character position start
	End       int    `json:"end"`        // Character position end
	Confidence float64 `json:"confidence,omitempty"`
}

// EntityType constants
const (
	EntityTypeORG     = "ORG"
	EntityTypeMONEY   = "MONEY"
	EntityTypeDATE    = "DATE"
	EntityTypePERSON  = "PERSON"
	EntityTypeLAW     = "LAW"
	EntityTypePERCENT = "PERCENT"
)

// TransformedText represents text with entities replaced by placeholders
type TransformedText struct {
	OriginalText  string              `json:"original_text"`
	TransformedText string            `json:"transformed_text"`
	Placeholders  []Placeholder       `json:"placeholders"`
}

// Placeholder represents a variable token in the transformed text
type Placeholder struct {
	Token        string `json:"token"`        // {{CLIENT_NAME}}
	OriginalValue string `json:"original_value"` // "Zomato Limited"
	EntityType   string `json:"entity_type"`   // ORG
	Position     int    `json:"position"`     // Position in transformed text
}

// TruthSource represents the client's actual data for placeholder replacement
type TruthSource struct {
	// Company Information
	ClientName          string `json:"client_name"`
	ClientLegalName     string `json:"client_legal_name"`
	CIN                 string `json:"cin"`
	IncorporationDate   string `json:"incorporation_date"`
	RegisteredOffice    string `json:"registered_office"`
	CorporateOffice     string `json:"corporate_office,omitempty"`
	Website             string `json:"website,omitempty"`
	
	// Capital Structure
	AuthorizedCapital   string `json:"authorized_capital"`
	PaidUpCapital       string `json:"paid_up_capital"`
	FaceValue           string `json:"face_value"`
	
	// Promoters
	Promoters           []string `json:"promoters"`
	
	// Financial Data
	TotalRevenue        string `json:"total_revenue,omitempty"`
	PAT                 string `json:"pat,omitempty"`
	
	// Custom Fields (for flexibility)
	CustomFields        map[string]string `json:"custom_fields,omitempty"`
}

// Section represents a DRHP section from the master schema
type Section struct {
	ID          string     `json:"id"`
	Title       string     `json:"title"`
	Priority    int        `json:"priority"` // 1=High (History, Capital, Govt Approvals), 2=Medium, 3=Low
	Subsections []Section  `json:"subsections,omitempty"`
}

// MasterSchema represents the complete SEBI ICDR Schedule VI structure
type MasterSchema struct {
	Sections         []Section `json:"sections"`
	PrioritySections []string  `json:"priority_sections"`
	Metadata         struct {
		Version     string `json:"version"`
		BasedOn     string `json:"based_on"`
		LastUpdated string `json:"last_updated"`
	} `json:"metadata"`
}

// SearchFilters for filtering search results
type SearchFilters struct {
	Years        []int    `json:"years,omitempty"`
	Industries   []string `json:"industries,omitempty"`
	LeadManagers []string `json:"lead_managers,omitempty"`
	Limit        int      `json:"limit,omitempty"`
}

// SearchResult represents a search result with relevance score
type SearchResult struct {
	Chunk    Chunk   `json:"chunk"`
	Score    float64 `json:"score"`
	DRHP     *DRHPMetadata `json:"drhp,omitempty"`
}

// Classification result from LLM
type Classification struct {
	CompanyName   string   `json:"company_name"`
	MacroSector   string   `json:"macro_sector"`
	Sector        string   `json:"sector"`
	Industry      string   `json:"industry"`
	LeadManagers  []string `json:"lead_managers"`
	Confidence    float64  `json:"confidence,omitempty"`
}

// DocumentStatus for UI status indicators
type DocumentStatus string

const (
	StatusEmpty      DocumentStatus = "empty"      // Red
	StatusInProgress DocumentStatus = "in_progress" // Yellow
	StatusCompleted  DocumentStatus = "completed"   // Green
)

// SectionStatus tracks completion status of each section in the draft
type SectionStatus struct {
	SectionID   string         `json:"section_id"`
	Status      DocumentStatus `json:"status"`
	WordCount   int            `json:"word_count"`
	LastUpdated time.Time      `json:"last_updated"`
}
