from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.user import User
from app.models.mood import MoodLog
from app.schemas.mood import MoodLogCreate, MoodLogResponse, MoodAnalysisRequest, MoodAnalysisResult
from app.services.emotion_analyzer import emotion_analyzer
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

@router.post("/analyze", response_model=MoodAnalysisResult)
def analyze_mood(input_data: MoodAnalysisRequest):
    content = input_data.text or input_data.voice_note_transcript or input_data.feeling_type or "Feeling calm and focused"
    res = emotion_analyzer.analyze_text(content)
    return res

@router.post("/log", response_model=MoodLogResponse)
def log_mood(
    mood_in: MoodLogCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    analysis_text = f"{mood_in.notes or ''} {' '.join(mood_in.emotions)} {' '.join(mood_in.triggers)}"
    res = emotion_analyzer.analyze_text(analysis_text)
    
    new_log = MoodLog(
        user_id=current_user.id,
        mood_rating=mood_in.mood_rating,
        emotions=mood_in.emotions,
        triggers=mood_in.triggers,
        notes=mood_in.notes,
        sentiment_score=res["sentiment_score"],
        stress_score=res["stress_score"],
        burnout_risk=res["burnout_risk"],
        wellness_score=res["mental_wellness_score"],
        confidence_score=res["confidence_score"]
    )
    db.add(new_log)
    db.commit()
    db.refresh(new_log)
    return new_log

@router.get("/history", response_model=List[MoodLogResponse])
def get_mood_history(
    limit: int = 30,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    logs = db.query(MoodLog).filter(MoodLog.user_id == current_user.id).order_by(MoodLog.created_at.desc()).limit(limit).all()
    return logs
