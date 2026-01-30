# AutoDraft IPO

AI-powered DRHP drafting tool with drag-and-drop assembly from 773+ historical prospectuses.

## Quick Start

### Option 1: Using start script
```batch
# Double-click or run from terminal:
start.bat
```

### Option 2: Manual start

**Terminal 1 - Backend (Go):**
```powershell
cd backend
go run ./cmd/server
```

**Terminal 2 - Frontend (Next.js):**
```powershell
cd frontend
npm run dev
```

Then open http://localhost:3000

## Project Structure

```
DRHP Assistant/
├── backend/                 # Go API server
│   ├── cmd/server/         # Entry point
│   ├── internal/           # Internal packages
│   │   ├── api/           # HTTP handlers
│   │   ├── models/        # Data structures
│   │   └── storage/       # ChromaDB client
│   ├── pkg/               # Public packages
│   │   ├── pdf/          # PDF extraction
│   │   ├── search/       # Search service
│   │   ├── ner/          # NER service
│   │   └── export/       # DOCX export
│   └── data/             # JSON configs
│       ├── master_schema.json
│       └── industry_categories.json
├── frontend/              # Next.js app
│   └── src/
│       ├── app/          # Pages
│       ├── components/   # React components
│       └── lib/          # Utilities
├── downloads/            # 773 DRHP PDFs
│   ├── 2020/
│   ├── 2021/
│   ...
└── start.bat            # Quick start script
```

## Features (Implemented)

- ✅ 3-pane layout (Navigation / Knowledge / Editor)
- ✅ SEBI ICDR Schedule VI structure navigation
- ✅ Drag-and-drop snippets with entity highlighting
- ✅ Auto-placeholder transformation (ORG, MONEY, DATE)
- ✅ Truth Source sidebar for client data
- ✅ Click-to-fill placeholders

## Coming Soon

- 🔄 ChromaDB integration for semantic search
- 🔄 HuggingFace NER for entity detection
- 🔄 Batch classification of 773 PDFs
- 🔄 Word document export
