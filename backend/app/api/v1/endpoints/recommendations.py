from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.mood import MoodLog
from app.schemas.recommendation import DynamicRecommendationResponse
from app.services.recommendation_engine import recommendation_engine
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

@router.get("/generate", response_model=DynamicRecommendationResponse)
def get_recommendations(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    latest_mood = db.query(MoodLog).filter(MoodLog.user_id == current_user.id).order_by(MoodLog.created_at.desc()).first()
    
    current_stress = latest_mood.stress_score if latest_mood else (current_user.stress_level * 10.0 if current_user.stress_level else 45.0)
    current_rating = latest_mood.mood_rating if latest_mood else 7
    
    plan = recommendation_engine.generate_personalized_plan(
        user=current_user,
        current_stress=current_stress,
        current_mood=current_rating
    )
    return plan
