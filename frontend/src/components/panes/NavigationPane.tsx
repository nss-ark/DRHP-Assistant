"use client";

import { useState, useEffect } from "react";
import {
    ChevronRight,
    ChevronDown,
    FileText,
    AlertCircle,
    CheckCircle,
    Circle
} from "lucide-react";

interface Section {
    id: string;
    title: string;
    priority: number;
    subsections?: Section[];
}

interface NavigationPaneProps {
    activeSection: string | null;
    onSectionSelect: (sectionId: string) => void;
}

// Master schema (will be fetched from API)
const MASTER_SCHEMA: Section[] = [
    {
        id: "section_1",
        title: "Section I: General Information",
        priority: 3,
        subsections: [
            { id: "1.1", title: "Definitions and Abbreviations", priority: 3 },
            { id: "1.2", title: "Presentation of Financial Information", priority: 3 },
            { id: "1.3", title: "Forward Looking Statements", priority: 3 },
        ],
    },
    {
        id: "section_2",
        title: "Section II: Risk Factors",
        priority: 2,
        subsections: [
            { id: "2.1", title: "Risks Relating to Business", priority: 2 },
            { id: "2.2", title: "Risks Relating to Industry", priority: 2 },
            { id: "2.3", title: "Internal Risk Factors", priority: 2 },
        ],
    },
    {
        id: "section_4",
        title: "Section IV: About the Issuer",
        priority: 1,
        subsections: [
            { id: "4.1", title: "Industry Overview", priority: 2 },
            { id: "4.2", title: "Our Business", priority: 2 },
            { id: "4.4", title: "History and Corporate Matters", priority: 1 },
            { id: "4.5", title: "Our Subsidiaries", priority: 2 },
            { id: "4.6", title: "Our Management", priority: 2 },
            { id: "4.7", title: "Our Promoters", priority: 2 },
        ],
    },
    {
        id: "section_6",
        title: "Section VI: Legal Information",
        priority: 1,
        subsections: [
            { id: "6.1", title: "Outstanding Litigation", priority: 2 },
            { id: "6.2", title: "Government Approvals", priority: 1 },
            { id: "6.3", title: "Other Regulatory Disclosures", priority: 2 },
        ],
    },
    {
        id: "section_7",
        title: "Section VII: Offer Information",
        priority: 1,
        subsections: [
            { id: "7.1", title: "Capital Structure", priority: 1 },
            { id: "7.2", title: "Objects of the Offer", priority: 2 },
            { id: "7.3", title: "Basis for Offer Price", priority: 2 },
        ],
    },
];

// Mock section status (will come from actual document state)
const SECTION_STATUS: Record<string, "empty" | "in_progress" | "completed"> = {
    "4.4": "in_progress",
    "7.1": "empty",
    "6.2": "empty",
};

export default function NavigationPane({ activeSection, onSectionSelect }: NavigationPaneProps) {
    const [expandedSections, setExpandedSections] = useState<Set<string>>(
        new Set(["section_4", "section_6", "section_7"]) // Expand priority sections by default
    );

    const toggleExpand = (sectionId: string) => {
        const newExpanded = new Set(expandedSections);
        if (newExpanded.has(sectionId)) {
            newExpanded.delete(sectionId);
        } else {
            newExpanded.add(sectionId);
        }
        setExpandedSections(newExpanded);
    };

    const getStatusIcon = (sectionId: string) => {
        const status = SECTION_STATUS[sectionId];
        switch (status) {
            case "completed":
                return <CheckCircle className="w-3.5 h-3.5 text-green-500" />;
            case "in_progress":
                return <AlertCircle className="w-3.5 h-3.5 text-yellow-500" />;
            case "empty":
                return <Circle className="w-3.5 h-3.5 text-red-500" />;
            default:
                return null;
        }
    };

    const getPriorityBadge = (priority: number) => {
        if (priority === 1) {
            return (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-medium">
                    Priority
                </span>
            );
        }
        return null;
    };

    const renderSection = (section: Section, depth: number = 0) => {
        const hasChildren = section.subsections && section.subsections.length > 0;
        const isExpanded = expandedSections.has(section.id);
        const isActive = activeSection === section.id;

        return (
            <div key={section.id}>
                <div
                    className={`tree-node ${isActive ? "active" : ""}`}
                    style={{ paddingLeft: `${depth * 12 + 8}px` }}
                    onClick={() => {
                        if (hasChildren) {
                            toggleExpand(section.id);
                        } else {
                            onSectionSelect(section.id);
                        }
                    }}
                >
                    {hasChildren ? (
                        isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        ) : (
                            <ChevronRight className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        )
                    ) : (
                        <FileText className="w-4 h-4 text-slate-500 flex-shrink-0" />
                    )}

                    <span className="flex-1 text-sm truncate">{section.title}</span>

                    {getStatusIcon(section.id)}
                    {getPriorityBadge(section.priority)}
                </div>

                {hasChildren && isExpanded && (
                    <div>
                        {section.subsections!.map((sub) => renderSection(sub, depth + 1))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="w-[15%] min-w-[200px] border-r border-slate-800 flex flex-col bg-slate-900/50">
            {/* Header */}
            <div className="p-4 border-b border-slate-800">
                <h2 className="text-sm font-semibold text-slate-300">DRHP Structure</h2>
                <p className="text-xs text-slate-500 mt-1">SEBI ICDR Schedule VI</p>
            </div>

            {/* Tree */}
            <div className="flex-1 overflow-y-auto p-2">
                {MASTER_SCHEMA.map((section) => renderSection(section))}
            </div>

            {/* Stats */}
            <div className="p-4 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Completed</span>
                    <span className="text-green-400">0 / 28</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-0 transition-all duration-300" />
                </div>
            </div>
        </div>
    );
}
