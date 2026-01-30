import os
import json
import time
import re
import fitz  # PyMuPDF
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from tqdm import tqdm

# Configuration
BASE_DIR = Path(__file__).parent.parent
DOWNLOADS_DIR = BASE_DIR / "downloads"
DATA_DIR = BASE_DIR / "backend" / "data"
METADATA_FILE = DATA_DIR / "metadata.json"
CATEGORIES_FILE = DATA_DIR / "industry_categories.json"

# Load Categories
try:
    with open(CATEGORIES_FILE, 'r') as f:
        CATEGORIES = json.load(f)
except Exception as e:
    print(f"Error loading categories: {e}")
    CATEGORIES = {}

def load_metadata():
    if METADATA_FILE.exists():
        with open(METADATA_FILE, 'r') as f:
            try:
                return json.load(f)
            except:
                return []
    return []

def save_metadata(metadata):
    with open(METADATA_FILE, 'w') as f:
        json.dump(metadata, f, indent=2)

def extract_text_first_n_pages(pdf_path, n=7):
    """Extract text from the first N pages for classification."""
    text = ""
    try:
        doc = fitz.open(pdf_path)
        for i in range(min(n, len(doc))):
            text += doc[i].get_text()
        doc.close()
    except Exception as e:
        print(f"Error reading {pdf_path}: {e}")
    return text

def extract_basic_info(text, filename):
    """Extract basic info using Regex heuristics."""
    info = {
        "id": filename,
        "file_name": filename,
        "company_name": "Unknown",
        "sector": "Unclassified",
        "listing_date": "",
        "lead_managers": [],
        "is_classified": False,
        "is_indexed": False
    }
    
    # 1. Company Name (Heuristic: "XXX Limited" on first page often in all caps or title)
    # Simple regex for "NAME LIMITED"
    name_match = re.search(r"([A-Z][A-Z\s.&]+\s(?:LIMITED|LTD\.?))", text[:1000])
    if name_match:
        info["company_name"] = name_match.group(1).strip()
    
    # 2. Lead Managers (Look for 'Book Running Lead Managers')
    if "Book Running Lead Manager" in text:
        # Heuristic: Find lines after this phrase
        pass
        
    return info

def classify_industry(text):
    """Keyword based classification."""
    text = text.lower()
    
    # Flatten categories for searching
    # Assuming standard structure or just using keywords map
    keywords = {
        "Technology": ["software", "technology", "saas", "cloud", "platform", "digital", "data"],
        "Healthcare": ["pharma", "hospital", "healthcare", "diagnostic", "drug", "medical"],
        "Finance": ["bank", "finance", "insurance", "lending", "nbfc", "wealth", "asset"],
        "Manufacturing": ["manufacturing", "factory", "industrial", "steel", "cement", "power"],
        "Consumer": ["retail", "consumer", "food", "fashion", "apparel", "brand"],
        "Real Estate": ["real estate", "infrastructure", "construction", "developer"],
    }
    
    scores = {k: 0 for k in keywords}
    
    for cat, words in keywords.items():
        for word in words:
            scores[cat] += text.count(word)
            
    # Return top category
    best_cat = max(scores, key=scores.get)
    if scores[best_cat] > 0:
        return best_cat
    return "Others"

def process_pdf(pdf_path):
    text = extract_text_first_n_pages(pdf_path)
    if not text:
        return None
        
    info = extract_basic_info(text, pdf_path.name)
    info["sector"] = classify_industry(text)
    info["is_classified"] = True
    
    return info

def main():
    print(f"Starting Batch Classification on {DOWNLOADS_DIR}")
    
    existing_meta = {m["file_name"]: m for m in load_metadata()}
    pdf_files = list(DOWNLOADS_DIR.rglob("*.pdf"))
    
    new_meta = []
    
    # Process files
    with ThreadPoolExecutor(max_workers=4) as executor:
        results = list(tqdm(executor.map(process_pdf, pdf_files), total=len(pdf_files), desc="Classifying"))
        
    # Merge results
    for res in results:
        if res:
            if res["file_name"] in existing_meta:
                # Update existing (keep index status if any)
                existing = existing_meta[res["file_name"]]
                res["is_indexed"] = existing.get("is_indexed", False)
                existing_meta[res["file_name"]] = res
            else:
                existing_meta[res["file_name"]] = res
                
    # Save
    final_list = list(existing_meta.values())
    save_metadata(final_list)
    print(f"\nSaved metadata for {len(final_list)} PDFs.")

if __name__ == "__main__":
    main()
