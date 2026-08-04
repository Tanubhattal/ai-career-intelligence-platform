from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, users, mood, journal, recommendations,
    therapist, meditation, dashboard, gamification,
    analytics, notifications, admin
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(users.router, prefix="/users", tags=["Users"])
api_router.include_router(mood.router, prefix="/mood", tags=["AI Mood Detection"])
api_router.include_router(journal.router, prefix="/journal", tags=["AI Journal"])
api_router.include_router(recommendations.router, prefix="/recommendations", tags=["Personalized Wellness Engine"])
api_router.include_router(therapist.router, prefix="/therapist", tags=["AI Therapist Chatbot"])
api_router.include_router(meditation.router, prefix="/meditation", tags=["Guided Meditation"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["Wellness Dashboard"])
api_router.include_router(gamification.router, prefix="/gamification", tags=["Gamification & XP"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["Analytics & Reports"])
api_router.include_router(notifications.router, prefix="/notifications", tags=["Smart Notifications"])
api_router.include_router(admin.router, prefix="/admin", tags=["Admin Portal"])
