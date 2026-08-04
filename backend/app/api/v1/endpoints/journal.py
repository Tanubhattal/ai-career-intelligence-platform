from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.user import User
from app.models.journal import JournalEntry
from app.schemas.journal import JournalCreate, JournalResponse
from app.services.emotion_analyzer import emotion_analyzer
from app.services.nlp_extractor import nlp_extractor
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

@router.post("/create", response_model=JournalResponse)
def create_journal_entry(
    entry_in: JournalCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    emotion_res = emotion_analyzer.analyze_text(entry_in.content)
    keywords = nlp_extractor.extract_keywords(entry_in.content)
    summary = nlp_extractor.generate_summary(entry_in.content)
    habits = nlp_extractor.detect_habits_and_patterns(entry_in.content)
    
    entry = JournalEntry(
        user_id=current_user.id,
        title=entry_in.title or "Daily Reflections",
        content=entry_in.content,
        voice_note_url=entry_in.voice_note_url,
        image_url=entry_in.image_url,
        sentiment_score=emotion_res["sentiment_score"],
        dominant_emotion=emotion_res["dominant_emotion"],
        keywords=keywords,
        ai_summary=summary,
        stress_score=emotion_res["stress_score"],
        burnout_risk=emotion_res["burnout_risk"],
        depression_risk_index=emotion_res["depression_risk_index"],
        anxiety_level=emotion_res["anxiety_level"],
        positive_habits=habits["positive_habits"],
        negative_patterns=habits["negative_patterns"]
    )
    
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return entry

@router.get("/list", response_model=List[JournalResponse])
def get_journal_entries(
    limit: int = 20,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(JournalEntry).filter(JournalEntry.user_id == current_user.id).order_by(JournalEntry.created_at.desc()).limit(limit).all()

@router.delete("/{journal_id}")
def delete_journal(
    journal_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entry = db.query(JournalEntry).filter(JournalEntry.id == journal_id, JournalEntry.user_id == current_user.id).first()
    if not entry:
        raise HTTPException(status_code=404, detail="Journal entry not found")
    db.delete(entry)
    db.commit()
    return {"message": "Journal entry deleted"}
