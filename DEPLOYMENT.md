# AI Career Intelligence Platform – Deployment Guide

## 1. Local Development

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
API Swagger docs: `http://localhost:8000/docs`

### Train ML Classifier
```bash
python ml/train_model.py
```

### Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
Dashboard URL: `http://localhost:3000`

---

## 2. Docker Compose (PostgreSQL + pgvector + FastAPI + Next.js)

```bash
docker compose up --build
```

Services:
- `postgres`: `pgvector/pgvector:pg16` on port `5432`
- `backend`: FastAPI API on port `8000`
- `frontend`: Next.js production UI on port `3000`
