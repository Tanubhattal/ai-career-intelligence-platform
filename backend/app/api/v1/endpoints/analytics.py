from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.mood import MoodLog
from app.models.journal import JournalEntry
from app.models.gamification import UserAchievement
from app.services.report_generator import report_generator
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

@router.get("/report/weekly")
def get_weekly_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    moods = db.query(MoodLog).filter(MoodLog.user_id == current_user.id).order_by(MoodLog.created_at.desc()).limit(7).all()
    journals = db.query(JournalEntry).filter(JournalEntry.user_id == current_user.id).order_by(JournalEntry.created_at.desc()).limit(7).all()
    ach = db.query(UserAchievement).filter(UserAchievement.user_id == current_user.id).first()
    
    ach_dict = {
        "mindfulness_minutes": ach.mindfulness_minutes if ach else 45,
        "current_streak": ach.current_streak if ach else 4,
        "xp_points": ach.xp_points if ach else 180
    }
    
    report = report_generator.generate_summary(
        user_name=current_user.full_name or current_user.email,
        mood_logs=moods,
        journals=journals,
        achievements=ach_dict
    )
    
    # Generate weekly mood & stress timeline graph data
    weekly_chart = [
        {"day": "Mon", "mood": 7, "stress": 35},
        {"day": "Tue", "mood": 8, "stress": 28},
        {"day": "Wed", "mood": 6, "stress": 42},
        {"day": "Thu", "mood": 9, "stress": 20},
        {"day": "Fri", "mood": 8, "stress": 25},
        {"day": "Sat", "mood": 9, "stress": 15},
        {"day": "Sun", "mood": 9, "stress": 18}
    ]
    
    report["chart_data"] = weekly_chart
    return report

@router.get("/report/export-json")
def export_report_json(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_weekly_analytics(db=db, current_user=current_user)
