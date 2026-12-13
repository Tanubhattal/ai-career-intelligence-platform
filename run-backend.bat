@echo off
echo Starting CareerIntel.AI Backend Server (FastAPI on Port 8000)...
cd backend
..\venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
pause
