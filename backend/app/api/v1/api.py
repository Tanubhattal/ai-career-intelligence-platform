from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, resumes, jobs, match, skills,
    resume_improvement, chat, evaluation, health
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(resumes.router, prefix="/resumes", tags=["Resumes & Parsing"])
api_router.include_router(jobs.router, prefix="/jobs", tags=["Job Description Analysis"])
api_router.include_router(match.router, prefix="/match", tags=["Hybrid Match Engine & XAI"])
api_router.include_router(skills.router, prefix="/skills", tags=["Skill Gap Dashboard"])
api_router.include_router(resume_improvement.router, prefix="/resume/improve", tags=["LLM Resume Improvements"])
api_router.include_router(chat.router, prefix="/chat", tags=["RAG Career Assistant"])
api_router.include_router(evaluation.router, prefix="/evaluation", tags=["System Evaluation & Telemetry"])
api_router.include_router(health.router, prefix="/health", tags=["Health Check"])
