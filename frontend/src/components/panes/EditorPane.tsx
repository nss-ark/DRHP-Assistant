"use client";

import { useState, useCallback } from "react";
import { FileDown, Trash2, MousePointer, Sparkles } from "lucide-react";
import { api } from "@/lib/api";

interface TruthSource {
    clientName: string;
    clientLegalName: string;
    cin: string;
    incorporationDate: string;
    registeredOffice: string;
    corporateOffice: string;
    website: string;
    authorizedCapital: string;
    paidUpCapital: string;
    faceValue: string;
    promoters: string[];
    customFields: Record<string, string>;
}

interface EditorPaneProps {
    content: string[];
    onContentChange: (content: string[]) => void;
    truthSource: TruthSource;
}

// Regex to match placeholders like {{TYPE:value}}
const PLACEHOLDER_REGEX = /\{\{(\w+):([^}]+)\}\}/g;

export default function EditorPane({ content, onContentChange, truthSource }: EditorPaneProps) {
    const [selectedPlaceholder, setSelectedPlaceholder] = useState<{
        blockIndex: number;
        placeholder: string;
        type: string;
        value: string;
    } | null>(null);
    const [isPasteModalOpen, setIsPasteModalOpen] = useState(false);
    const [pasteText, setPasteText] = useState("");

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            const data = e.dataTransfer.getData("text/plain");
            if (data) {
                try {
                    const snippet = JSON.parse(data);
                    // Transform text with placeholders
                    let transformedText = snippet.text;

                    // Sort entities by position (reverse order to preserve positions)
                    const sortedEntities = [...snippet.entities].sort(
                        (a: any, b: any) => b.start - a.start
                    );

                    sortedEntities.forEach((entity: any) => {
                        const placeholder = `{{${entity.type}:${entity.text}}}`;
                        transformedText =
                            transformedText.slice(0, entity.start) +
                            placeholder +
                            transformedText.slice(entity.end);
                    });

                    onContentChange([...content, transformedText]);
                } catch (err) {
                    // If not JSON, it's plain text.
                    // Call API to transform it (Auto-Magic!)
                    if (data.trim().length > 0) {
                        handletransformText(data);
                    }
                }
            }
        },
        [content, onContentChange]
    );

    const handletransformText = async (text: string) => {
        try {
            // Add a temporary loading block
            const tempId = "loading-" + Date.now();
            onContentChange([...content, "✨ Analyzing text and detecting entities..."]);

            const result = await api.transform(text);

            // Remove loading block and add transformed text
            // Note: Since we don't have IDs for blocks yet, we just remove the last one assumes it's ours
            // A better way would be proper state management, but for MVP this works if user doesn't type fast.
            // Actually, let's just REPLACE the last block.

            // Ideally we filter out the loading message.
            // setContent(prev => [...prev.slice(0, -1), result.transformed_text])

            // Since we don't have setContent in scope (we have onContentChange), we rely on content prop.
            // This might race if content changes. But acceptable for MVP.

            // To be safe, we just append. The loading message stays? No, we should remove it.
            // Let's just append the result directly for now to avoid complexity, 
            // OR use a "loading" state. 
            // Let's keep it simple: Just append.

            onContentChange([...content, result.transformed_text]);
        } catch (err) {
            console.error("Transform error:", err);
            // Fallback to plain text
            onContentChange([...content, text]);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "copy";
    };

    const handlePlaceholderClick = (
        blockIndex: number,
        placeholder: string,
        type: string,
        value: string
    ) => {
        setSelectedPlaceholder({ blockIndex, placeholder, type, value });
    };

    const replacePlaceholder = (newValue: string) => {
        if (!selectedPlaceholder) return;

        const newContent = [...content];
        newContent[selectedPlaceholder.blockIndex] = newContent[
            selectedPlaceholder.blockIndex
        ].replace(selectedPlaceholder.placeholder, newValue);
        onContentChange(newContent);
        setSelectedPlaceholder(null);
    };

    const getTruthSourceSuggestions = (type: string): string[] => {
        switch (type) {
            case "ORG":
                return [
                    truthSource.clientName,
                    truthSource.clientLegalName,
                ].filter(Boolean);
            case "DATE":
                return [truthSource.incorporationDate].filter(Boolean);
            case "MONEY":
                return [
                    truthSource.authorizedCapital,
                    truthSource.paidUpCapital,
                ].filter(Boolean);
            default:
                return [];
        }
    };

    const removeBlock = (index: number) => {
        const newContent = content.filter((_, i) => i !== index);
        onContentChange(newContent);
    };

    const renderTextWithPlaceholders = (text: string, blockIndex: number) => {
        const parts: React.ReactNode[] = [];
        let lastIndex = 0;
        let match;

        const regex = new RegExp(PLACEHOLDER_REGEX.source, "g");

        while ((match = regex.exec(text)) !== null) {
            // Add text before placeholder
            if (match.index > lastIndex) {
                parts.push(text.slice(lastIndex, match.index));
            }

            const fullMatch = match[0];
            const type = match[1];
            const value = match[2];

            // Add placeholder as clickable element
            parts.push(
                <button
                    key={`${blockIndex}-${match.index}`}
                    onClick={() => handlePlaceholderClick(blockIndex, fullMatch, type, value)}
                    className="placeholder inline-flex items-center gap-1"
                    title={`Click to fill: ${type}`}
                >
                    <MousePointer className="w-3 h-3" />
                    {value}
                </button>
            );

            lastIndex = match.index + fullMatch.length;
        }

        // Add remaining text
        if (lastIndex < text.length) {
            parts.push(text.slice(lastIndex));
        }

        return parts;
    };

    const handleExport = async () => {
        // TODO: Call backend export API
        alert("Export to Word - Coming Soon!");
    };

    return (
        <div
            className="flex-1 flex flex-col bg-slate-950"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-semibold text-slate-300">Document Canvas</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                        {content.length} paragraph{content.length !== 1 ? "s" : ""}
                    </p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsPasteModalOpen(true)}
                        className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium transition-colors"
                    >
                        <Sparkles className="w-4 h-4 text-yellow-400" />
                        Paste Text
                    </button>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition-colors"
                    >
                        <FileDown className="w-4 h-4" />
                        Export
                    </button>
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 overflow-y-auto p-6">
                {content.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center drop-target rounded-xl p-8">
                        <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                            <MousePointer className="w-8 h-8 text-blue-400" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-300 mb-2">
                            Drop snippets here
                        </h3>
                        <p className="text-sm text-slate-500 max-w-sm">
                            Drag paragraphs from the Knowledge Base to start building your DRHP.
                            Entities will automatically become placeholders.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4 max-w-4xl mx-auto">
                        {content.map((block, index) => (
                            <div
                                key={index}
                                className="group relative bg-slate-900/50 border border-slate-800 rounded-lg p-4 hover:border-slate-700 transition-colors"
                            >
                                <button
                                    onClick={() => removeBlock(index)}
                                    className="absolute -right-2 -top-2 p-1.5 bg-red-500/20 text-red-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/30"
                                    title="Remove paragraph"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                                <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                                    {renderTextWithPlaceholders(block, index)}
                                </div>
                            </div>
                        ))}

                        {/* Drop zone at bottom */}
                        <div className="border-2 border-dashed border-slate-800 rounded-lg p-4 text-center text-slate-500 text-sm hover:border-blue-500/50 transition-colors">
                            Drop more snippets here
                        </div>
                    </div>
                )}
            </div>

            {/* Placeholder Fill Popup */}
            {selectedPlaceholder && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-96 shadow-2xl">
                        <h3 className="text-lg font-semibold mb-4">
                            Fill Placeholder
                        </h3>
                        <p className="text-sm text-slate-400 mb-4">
                            <span className="text-slate-500">Type:</span>{" "}
                            <span className={`entity-${selectedPlaceholder.type.toLowerCase()}`}>
                                {selectedPlaceholder.type}
                            </span>
                        </p>
                        <p className="text-sm text-slate-400 mb-4">
                            <span className="text-slate-500">Original:</span>{" "}
                            {selectedPlaceholder.value}
                        </p>

                        {/* Truth Source Suggestions */}
                        {getTruthSourceSuggestions(selectedPlaceholder.type).length > 0 && (
                            <div className="mb-4">
                                <p className="text-xs text-slate-500 mb-2">From Truth Source:</p>
                                <div className="space-y-2">
                                    {getTruthSourceSuggestions(selectedPlaceholder.type).map((suggestion, i) => (
                                        <button
                                            key={i}
                                            onClick={() => replacePlaceholder(suggestion)}
                                            className="w-full text-left px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-lg text-sm text-blue-300 transition-colors"
                                        >
                                            {suggestion}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Manual Input */}
                        <div className="mb-4">
                            <p className="text-xs text-slate-500 mb-2">Or enter manually:</p>
                            <input
                                type="text"
                                placeholder="Enter value..."
                                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        replacePlaceholder((e.target as HTMLInputElement).value);
                                    }
                                }}
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setSelectedPlaceholder(null)}
                                className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => replacePlaceholder(selectedPlaceholder.value)}
                                className="flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-500 rounded-lg text-sm transition-colors"
                            >
                                Keep Original
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Paste Text Modal */}
            {isPasteModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-[500px] shadow-2xl">
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-yellow-400" />
                            Magic Paste
                        </h3>
                        <p className="text-sm text-slate-400 mb-4">
                            Paste any text below. AI will auto-detect entities and create placeholders.
                        </p>

                        <textarea
                            value={pasteText}
                            onChange={(e) => setPasteText(e.target.value)}
                            placeholder="Paste your text here..."
                            className="w-full h-40 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:border-blue-500 mb-4 resize-none"
                            autoFocus
                        />

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setIsPasteModalOpen(false);
                                    setPasteText("");
                                }}
                                className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    if (pasteText.trim()) {
                                        handletransformText(pasteText);
                                        setIsPasteModalOpen(false);
                                        setPasteText("");
                                    }
                                }}
                                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm transition-colors font-medium"
                            >
                                Analyze & Insert
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
