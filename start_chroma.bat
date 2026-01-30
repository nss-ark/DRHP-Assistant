@echo off
cd /d "E:\New folder\DRHP Assistant"
call venv\Scripts\activate
python -m uvicorn chromadb.app:app --host 0.0.0.0 --port 8000 --workers 1 --log-level info
