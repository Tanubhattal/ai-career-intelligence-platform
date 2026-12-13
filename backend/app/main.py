import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.models import Base
from app.core.database import engine
from app.core.seed import seed_initial_data
from app.api.v1.api import api_router

# Create database tables automatically on startup
Base.metadata.create_all(bind=engine)
seed_initial_data()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc",
    description="Production-Grade AI Career Intelligence Platform API with Hybrid Matching, Sentence Transformers, LLM Provider Abstraction, RAG Assistant, Data Analyst Skill Intelligence, and Responsible AI Guardrails."
)

# Enable CORS for Next.js / React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.API_V1_STR)


@app.get("/", tags=["Health Check"])
def root():
    return {
        "status": "online",
        "platform": "AI Career Intelligence Platform",
        "version": settings.VERSION,
        "docs_url": "/docs"
    }


if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
