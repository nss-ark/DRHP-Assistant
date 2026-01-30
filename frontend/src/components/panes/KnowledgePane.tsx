"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, Filter, Calendar, Building2, Users, GripVertical, Loader2 } from "lucide-react";
import { api, SearchResult } from "@/lib/api";

interface Snippet {
    id: string;
    text: string;
    companyName: string;
    year: number;
    sectionId: string;
    industry: string;
    leadManager: string;
    entities: Array<{
        text: string;
        type: string;
        start: number;
        end: number;
    }>;
}

interface KnowledgePaneProps {
    activeSection: string | null;
    onSnippetDrop: (snippet: Snippet) => void;
}

// Section titles for display
const SECTION_TITLES: Record<string, string> = {
    "4.4": "History and Certain Corporate Matters",
    "6.2": "Government Approvals",
    "7.1": "Capital Structure",
    "2.1": "Risks Relating to Business",
};

export default function KnowledgePane({ activeSection, onSnippetDrop }: KnowledgePaneProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedYear, setSelectedYear] = useState<number | null>(null);
    const [selectedIndustry, setSelectedIndustry] = useState("All Industries");
    const [showFilters, setShowFilters] = useState(false);
    const [draggedSnippet, setDraggedSnippet] = useState<Snippet | null>(null);

    // API State
    const [results, setResults] = useState<Snippet[]>([]);
    const [loading, setLoading] = useState(false);

    // Simple debounce logic since we don't have the hook file yet
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchQuery.trim().length > 2) {
                performSearch(searchQuery);
            } else {
                setResults([]);
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [searchQuery, selectedIndustry, selectedYear]);

    const performSearch = async (query: string) => {
        setLoading(true);
        try {
            // Prepare filters
            const filters: any = {};
            if (selectedIndustry !== "All Industries") {
                filters["industry"] = selectedIndustry;
            }
            // Year filter not supported in backend yet properly without metadata sync

            // Fix: Pass filters directly as 3rd arg, with limit inside (or api.ts handles extraction)
            // api.ts expects SearchFilters which has optional limit
            const searchFilters = {
                ...filters,
                limit: 20
            };

            const apiResults = await api.search(query, activeSection || "", searchFilters);

            // Map to Snippet interface
            const mapped: Snippet[] = apiResults.map((r, i) => ({
                id: `${r.source}_${r.chunk_index}`,
                text: r.text,
                companyName: r.source.replace(".pdf", ""),
                year: 2024, // Placeholder since metadata incomplete in Chroma
                sectionId: activeSection || "Unknown",
                industry: r.industry,
                leadManager: "Unknown",
                entities: r.entities || []
            }));

            setResults(mapped);
        } catch (e) {
            console.error("Search failed", e);
        } finally {
            setLoading(false);
        }
    };

    const handleDragStart = (e: React.DragEvent, snippet: Snippet) => {
        setDraggedSnippet(snippet);
        e.dataTransfer.setData("text/plain", JSON.stringify(snippet));
        e.dataTransfer.effectAllowed = "copy";
    };

    const handleDragEnd = () => {
        setDraggedSnippet(null);
    };

    const highlightEntities = (text: string, entities: Snippet["entities"]) => {
        if (!entities || !entities.length) return text;

        // Sort entities by start position (reverse)
        const sorted = [...entities].sort((a, b) => b.start - a.start);

        let result = text;
        sorted.forEach((entity) => {
            const before = result.slice(0, entity.start);
            const entityText = result.slice(entity.start, entity.end);
            const after = result.slice(entity.end);

            const className = `entity-${entity.type.toLowerCase()}`;
            result = `${before}<span class="${className}" title="${entity.type}">${entityText}</span>${after}`;
        });

        return result;
    };

    return (
        <div className="w-[35%] min-w-[350px] border-r border-slate-800 flex flex-col bg-slate-900/30">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-300">Knowledge Base</h2>
                    <span className="text-xs text-slate-500">
                        {results.length} snippets
                    </span>
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search specific terms..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                </div>

                {/* Active Section Display */}
                {activeSection && (
                    <div className="text-xs text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg">
                        Showing: {SECTION_TITLES[activeSection] || activeSection}
                    </div>
                )}

                {/* Filter Toggle */}
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-300 transition-colors"
                >
                    <Filter className="w-3.5 h-3.5" />
                    {showFilters ? "Hide Filters" : "Show Filters"}
                </button>

                {/* Filters */}
                {showFilters && (
                    <div className="space-y-3 pt-2">
                        {/* Industry Filter */}
                        <div>
                            <label className="text-xs text-slate-500 mb-1.5 block">Industry</label>
                            <select
                                value={selectedIndustry}
                                onChange={(e) => setSelectedIndustry(e.target.value)}
                                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                            >
                                <option value="All Industries">All Industries</option>
                                <option value="Technology">Technology</option>
                                <option value="Financial Services">Financial Services</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Consumer">Consumer</option>
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {/* Snippets List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {loading ? (
                    <div className="flex justify-center py-8 text-slate-500">
                        <Loader2 className="w-6 h-6 animate-spin" />
                    </div>
                ) : results.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                        <p className="text-sm">{searchQuery.length > 2 ? "No results found" : "Type to search"}</p>
                        <p className="text-xs mt-1">Search through 700+ indexed DRHPs</p>
                    </div>
                ) : (
                    results.map((snippet) => (
                        <div
                            key={snippet.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, snippet)}
                            onDragEnd={handleDragEnd}
                            className={`snippet-card ${draggedSnippet?.id === snippet.id ? "dragging" : ""
                                }`}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                                        <span className="text-sm font-medium text-slate-200 truncate max-w-[200px]" title={snippet.companyName}>
                                            {snippet.companyName}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {snippet.year}
                                        </span>
                                        <span>{snippet.industry}</span>
                                    </div>
                                </div>
                                <GripVertical className="w-4 h-4 text-slate-600" />
                            </div>

                            {/* Text with highlighted entities */}
                            <div
                                className="text-sm text-slate-300 leading-relaxed line-clamp-4"
                                dangerouslySetInnerHTML={{
                                    __html: highlightEntities(snippet.text, snippet.entities),
                                }}
                            />
                        </div>
                    ))
                )}
            </div>

            {/* Drag Hint */}
            <div className="p-3 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-500">
                    Drag snippets to the editor →
                </p>
            </div>
        </div>
    );
}
