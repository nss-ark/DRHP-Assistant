package pdf

import (
	"bytes"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
)

// Extractor handles PDF text extraction using pdftotext
type Extractor struct {
	pdftotext string // Path to pdftotext executable
}

// NewExtractor creates a new PDF extractor
func NewExtractor() (*Extractor, error) {
	// Check if pdftotext is available
	path, err := exec.LookPath("pdftotext")
	if err != nil {
		return nil, fmt.Errorf("pdftotext not found in PATH: %w", err)
	}
	return &Extractor{pdftotext: path}, nil
}

// ExtractAll extracts all text from a PDF file
func (e *Extractor) ExtractAll(pdfPath string) (string, error) {
	cmd := exec.Command(e.pdftotext, "-layout", "-enc", "UTF-8", pdfPath, "-")
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	
	if err := cmd.Run(); err != nil {
		return "", fmt.Errorf("pdftotext failed: %s - %w", stderr.String(), err)
	}
	
	return stdout.String(), nil
}

// ExtractPages extracts text from specific page range (1-indexed)
func (e *Extractor) ExtractPages(pdfPath string, startPage, endPage int) (string, error) {
	cmd := exec.Command(e.pdftotext, 
		"-layout", 
		"-enc", "UTF-8",
		"-f", strconv.Itoa(startPage),
		"-l", strconv.Itoa(endPage),
		pdfPath, 
		"-",
	)
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	
	if err := cmd.Run(); err != nil {
		return "", fmt.Errorf("pdftotext failed: %s - %w", stderr.String(), err)
	}
	
	return stdout.String(), nil
}

// GetPageCount returns the number of pages in a PDF
func (e *Extractor) GetPageCount(pdfPath string) (int, error) {
	// Use pdfinfo to get page count
	pdfinfo, err := exec.LookPath("pdfinfo")
	if err != nil {
		// Fallback: try to extract and count form feeds
		return e.estimatePageCount(pdfPath)
	}
	
	cmd := exec.Command(pdfinfo, pdfPath)
	var stdout bytes.Buffer
	cmd.Stdout = &stdout
	
	if err := cmd.Run(); err != nil {
		return 0, err
	}
	
	// Parse "Pages: X" from output
	output := stdout.String()
	re := regexp.MustCompile(`Pages:\s+(\d+)`)
	matches := re.FindStringSubmatch(output)
	if len(matches) < 2 {
		return 0, fmt.Errorf("could not parse page count")
	}
	
	return strconv.Atoi(matches[1])
}

func (e *Extractor) estimatePageCount(pdfPath string) (int, error) {
	// Simple estimation by counting form feeds in extracted text
	text, err := e.ExtractAll(pdfPath)
	if err != nil {
		return 0, err
	}
	// Form feed character = page break in pdftotext output
	return strings.Count(text, "\f") + 1, nil
}

// TOCEntry represents a table of contents entry
type TOCEntry struct {
	Title     string `json:"title"`
	PageNum   int    `json:"page_num"`
	Level     int    `json:"level"`
	SectionID string `json:"section_id,omitempty"` // Mapped to master schema
}

// ExtractTOC attempts to extract the Table of Contents from early pages
func (e *Extractor) ExtractTOC(pdfPath string) ([]TOCEntry, error) {
	// TOC is typically in pages 2-10
	text, err := e.ExtractPages(pdfPath, 2, 10)
	if err != nil {
		return nil, err
	}
	
	return parseTOC(text), nil
}

// parseTOC parses TOC entries from extracted text
func parseTOC(text string) []TOCEntry {
	var entries []TOCEntry
	
	// Common TOC patterns in DRHPs
	patterns := []*regexp.Regexp{
		// "SECTION I - GENERAL INFORMATION ...................... 45"
		regexp.MustCompile(`(?i)(SECTION\s+[IVX]+[\s\-:]+[A-Z\s&]+)[\s\.]+(\d+)`),
		// "RISK FACTORS .... 23"
		regexp.MustCompile(`(?i)^([A-Z][A-Z\s&]+(?:FACTORS|INFORMATION|MATTERS|STRUCTURE|APPROVALS))[\s\.]+(\d+)`),
		// "1. Definitions and Abbreviations ....... 5"
		regexp.MustCompile(`(?i)^(\d+\.?\s+[A-Za-z\s&]+)[\s\.]+(\d+)`),
	}
	
	lines := strings.Split(text, "\n")
	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		
		for _, pattern := range patterns {
			matches := pattern.FindStringSubmatch(line)
			if len(matches) >= 3 {
				pageNum, _ := strconv.Atoi(matches[2])
				entry := TOCEntry{
					Title:   strings.TrimSpace(matches[1]),
					PageNum: pageNum,
					Level:   determineTOCLevel(matches[1]),
				}
				entries = append(entries, entry)
				break
			}
		}
	}
	
	return entries
}

func determineTOCLevel(title string) int {
	title = strings.ToUpper(title)
	if strings.HasPrefix(title, "SECTION") {
		return 1
	}
	if strings.HasPrefix(title, "PART") {
		return 2
	}
	return 3
}

// CoverPageInfo contains info extracted from the cover page
type CoverPageInfo struct {
	CompanyName   string   `json:"company_name"`
	LeadManagers  []string `json:"lead_managers"`
	IssueType     string   `json:"issue_type"` // "Fresh Issue", "OFS", etc.
}

// ExtractCoverPage extracts key information from the cover page
func (e *Extractor) ExtractCoverPage(pdfPath string) (*CoverPageInfo, error) {
	// Cover page is typically page 1
	text, err := e.ExtractPages(pdfPath, 1, 3)
	if err != nil {
		return nil, err
	}
	
	return parseCoverPage(text), nil
}

func parseCoverPage(text string) *CoverPageInfo {
	info := &CoverPageInfo{}
	lines := strings.Split(text, "\n")
	
	// Company name is usually one of the first few lines after "DRAFT RED HERRING PROSPECTUS"
	foundDRHP := false
	for i, line := range lines {
		line = strings.TrimSpace(line)
		lineUpper := strings.ToUpper(line)
		
		// Look for DRHP marker
		if strings.Contains(lineUpper, "DRAFT RED HERRING PROSPECTUS") || 
		   strings.Contains(lineUpper, "RED HERRING PROSPECTUS") {
			foundDRHP = true
			continue
		}
		
		// Company name usually follows DRHP header
		if foundDRHP && info.CompanyName == "" {
			if len(line) > 5 && strings.Contains(lineUpper, "LIMITED") {
				info.CompanyName = cleanCompanyName(line)
				foundDRHP = false
			}
		}
		
		// Lead managers pattern
		if strings.Contains(lineUpper, "BOOK RUNNING LEAD MANAGER") || 
		   strings.Contains(lineUpper, "LEAD MANAGER") {
			// Next few lines are usually lead manager names
			for j := i + 1; j < len(lines) && j < i + 10; j++ {
				mgr := strings.TrimSpace(lines[j])
				mgrUpper := strings.ToUpper(mgr)
				// Lead managers usually end with Limited, Capital, Securities, etc.
				if strings.Contains(mgrUpper, "LIMITED") || 
				   strings.Contains(mgrUpper, "CAPITAL") ||
				   strings.Contains(mgrUpper, "SECURITIES") {
					info.LeadManagers = append(info.LeadManagers, cleanCompanyName(mgr))
				}
			}
		}
	}
	
	return info
}

func cleanCompanyName(name string) string {
	// Remove common artifacts
	name = strings.TrimSpace(name)
	name = regexp.MustCompile(`\s+`).ReplaceAllString(name, " ")
	return name
}

// FileInfo returns basic file information
type FileInfo struct {
	Path     string `json:"path"`
	FileName string `json:"file_name"`
	Size     int64  `json:"size"`
	Year     int    `json:"year"`
}

// GetFileInfo extracts file metadata
func GetFileInfo(pdfPath string) (*FileInfo, error) {
	stat, err := os.Stat(pdfPath)
	if err != nil {
		return nil, err
	}
	
	// Extract year from path (assuming structure: downloads/YYYY/filename.pdf)
	year := extractYearFromPath(pdfPath)
	
	return &FileInfo{
		Path:     pdfPath,
		FileName: filepath.Base(pdfPath),
		Size:     stat.Size(),
		Year:     year,
	}, nil
}

func extractYearFromPath(path string) int {
	// Look for 4-digit year in path
	re := regexp.MustCompile(`[/\\](20\d{2})[/\\]`)
	matches := re.FindStringSubmatch(path)
	if len(matches) >= 2 {
		year, _ := strconv.Atoi(matches[1])
		return year
	}
	return 0
}
