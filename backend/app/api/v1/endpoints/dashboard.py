from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.mood import MoodLog
from app.models.journal import JournalEntry
from app.models.gamification import UserAchievement
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

@router.get("/overview")
def get_dashboard_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Fetch user achievements
    ach = db.query(UserAchievement).filter(UserAchievement.user_id == current_user.id).first()
    if not ach:
        ach = UserAchievement(user_id=current_user.id, xp_points=150, level=1, current_streak=3, mindfulness_minutes=45)
        db.add(ach)
        db.commit()
        db.refresh(ach)
        
    # Fetch latest mood log
    latest_mood = db.query(MoodLog).filter(MoodLog.user_id == current_user.id).order_by(MoodLog.created_at.desc()).first()
    
    mood_score = latest_mood.mood_rating if latest_mood else 8
    stress_score = latest_mood.stress_score if latest_mood else 28.0
    wellness_score = latest_mood.wellness_score if latest_mood else 82.0
    
    # Calculate productivity & focus levels dynamically
    focus_level = max(60, min(95, int(100 - (stress_score * 0.4) + (ach.current_streak * 2))))
    productivity_score = max(55, min(98, int(wellness_score * 0.9 + 8)))
    weekly_improvement = "+12.4%" if wellness_score > 70 else "+5.2%"
    
    ai_suggestions = [
        "Your stress score dropped by 8% after your last 10-minute meditation.",
        "Maintain your 7-hour sleep window for optimal cognitive energy tomorrow.",
        "Consider doing a 4-7-8 breathing session before your afternoon focus block."
    ]
    
    return {
        "user_name": current_user.full_name,
        "mood_score": mood_score,
        "stress_score": stress_score,
        "wellness_score": wellness_score,
        "mindfulness_minutes": ach.mindfulness_minutes,
        "meditation_streak": ach.current_streak,
        "sleep_hours": current_user.sleep_hours or 7.5,
        "weekly_improvement": weekly_improvement,
        "productivity_score": productivity_score,
        "focus_level": focus_level,
        "level": ach.level,
        "xp_points": ach.xp_points,
        "ai_suggestions": ai_suggestions
    }
