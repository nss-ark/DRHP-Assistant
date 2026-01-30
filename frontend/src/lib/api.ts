const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export interface DRHPMetadata {
    id: string;
    company_name: string;
    year: number;
    file_path: string;
    macro_sector: string;
    sector: string;
    industry: string;
    lead_managers: string[];
    is_indexed: boolean;
    is_classified: boolean;
}

export interface Chunk {
    id: string;
    drhp_id: string;
    section_id: string;
    section_title: string;
    text: string;
    page_start: number;
    page_end: number;
    entities: Entity[];
}

export interface Entity {
    text: string;
    type: string;
    start: number;
    end: number;
}

export interface SearchFilters {
    years?: number[];
    industries?: string[];
    lead_managers?: string[];
    limit?: number;
}

// Backend returns flat structure
export interface SearchResult {
    text: string;
    score: number;
    source: string;
    chunk_index: number;
    industry: string;
    // Optional fields if we add them later
    page_start?: number;
    entities?: Entity[];
}

// API Client
export const api = {
    // Get master schema
    async getSchema() {
        const res = await fetch(`${API_BASE}/schema`);
        return res.json();
    },

    // Get industry categories
    async getCategories() {
        const res = await fetch(`${API_BASE}/categories`);
        return res.json();
    },

    // Get all DRHP metadata
    async getMetadata(): Promise<DRHPMetadata[]> {
        const res = await fetch(`${API_BASE}/metadata`);
        return res.json();
    },

    // Search snippets
    async search(query: string, sectionId: string, filters: SearchFilters): Promise<SearchResult[]> {
        const { limit, ...restFilters } = filters;
        const res = await fetch(`${API_BASE}/search`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                query,
                limit: limit || 20,
                filters: restFilters
            }),
        });
        return res.json();
    },

    // Get snippets for a section
    async getSnippets(sectionId: string, filters: SearchFilters = {}): Promise<Chunk[]> {
        const params = new URLSearchParams();
        if (filters.years) params.set("years", filters.years.join(","));
        if (filters.industries) params.set("industries", filters.industries.join(","));
        if (filters.limit) params.set("limit", filters.limit.toString());

        const res = await fetch(`${API_BASE}/sections/${sectionId}/snippets?${params}`);
        const data = await res.json();
        return data.snippets || [];
    },

    // Transform text (NER)
    async transform(text: string): Promise<{
        original_text: string;
        transformed_text: string;
        entities: Entity[];
    }> {
        const res = await fetch(`${API_BASE}/transform`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
        });
        return res.json();
    },

    // Export to Word
    async exportDocx(content: string[], truthSource: Record<string, string>): Promise<Blob> {
        const res = await fetch(`${API_BASE}/export/docx`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content, truth_source: truthSource }),
        });
        return res.blob();
    },

    // List PDFs in downloads folder
    async listPDFs(): Promise<{ total: number; pdfs: { path: string; file_name: string; size: number }[] }> {
        const res = await fetch(`${API_BASE}/pdf/list`);
        return res.json();
    },

    // Get tagging status
    async getTagStatus(): Promise<{ total: number; classified: number; indexed: number }> {
        const res = await fetch(`${API_BASE}/tag/status`);
        return res.json();
    },
};
