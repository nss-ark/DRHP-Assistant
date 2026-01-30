"use client";

import { useState } from "react";
import NavigationPane from "@/components/panes/NavigationPane";
import KnowledgePane from "@/components/panes/KnowledgePane";
import EditorPane from "@/components/panes/EditorPane";
import TruthSourceSidebar from "@/components/editor/TruthSourceSidebar";
import { Settings, FileText } from "lucide-react";

// Types
export interface Section {
  id: string;
  title: string;
  priority: number;
  subsections?: Section[];
}

export interface TruthSource {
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

export interface Snippet {
  id: string;
  text: string;
  companyName: string;
  year: number;
  sectionId: string;
  entities: Array<{
    text: string;
    type: string;
    start: number;
    end: number;
  }>;
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>("4.4"); // History by default
  const [showTruthSource, setShowTruthSource] = useState(false);
  const [editorContent, setEditorContent] = useState<string[]>([]);
  const [truthSource, setTruthSource] = useState<TruthSource>({
    clientName: "",
    clientLegalName: "",
    cin: "",
    incorporationDate: "",
    registeredOffice: "",
    corporateOffice: "",
    website: "",
    authorizedCapital: "",
    paidUpCapital: "",
    faceValue: "₹ 10",
    promoters: [],
    customFields: {},
  });

  const handleSnippetDrop = (snippet: Snippet) => {
    // Transform text by replacing entities with placeholders
    let transformedText = snippet.text;

    // Sort entities by position (reverse order to preserve positions)
    const sortedEntities = [...snippet.entities].sort((a, b) => b.start - a.start);

    sortedEntities.forEach((entity) => {
      const placeholder = `{{${entity.type}:${entity.text}}}`;
      transformedText =
        transformedText.slice(0, entity.start) +
        placeholder +
        transformedText.slice(entity.end);
    });

    setEditorContent((prev) => [...prev, transformedText]);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-6 border-b border-slate-800 glass">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-blue-400" />
          <h1 className="text-lg font-semibold">
            AutoDraft <span className="text-blue-400">IPO</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">
            {truthSource.clientName || "No Client Selected"}
          </span>
          <button
            onClick={() => setShowTruthSource(!showTruthSource)}
            className={`p-2 rounded-lg transition-colors ${showTruthSource
              ? "bg-blue-500/20 text-blue-400"
              : "hover:bg-slate-800 text-slate-400"
              }`}
            title="Truth Source Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main 3-Pane Layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Pane A: Navigation (15%) */}
        <NavigationPane
          activeSection={activeSection}
          onSectionSelect={setActiveSection}
        />

        {/* Pane B: Knowledge Search (35%) */}
        <KnowledgePane
          activeSection={activeSection}
          onSnippetDrop={handleSnippetDrop}
        />

        {/* Pane C: Editor (50%) */}
        <EditorPane
          content={editorContent}
          onContentChange={setEditorContent}
          truthSource={truthSource}
        />

        {/* Truth Source Sidebar (overlay) */}
        {showTruthSource && (
          <TruthSourceSidebar
            truthSource={truthSource}
            onUpdate={setTruthSource}
            onClose={() => setShowTruthSource(false)}
          />
        )}
      </main>
    </div>
  );
}
