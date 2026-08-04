from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class JournalCreate(BaseModel):
    title: Optional[str] = "Daily Reflections"
    content: str
    voice_note_url: Optional[str] = None
    image_url: Optional[str] = None

class JournalResponse(BaseModel):
    id: int
    user_id: int
    title: Optional[str]
    content: str
    voice_note_url: Optional[str]
    image_url: Optional[str]
    sentiment_score: float
    dominant_emotion: str
    keywords: List[str]
    ai_summary: Optional[str]
    stress_score: float
    burnout_risk: str
    depression_risk_index: float
    anxiety_level: str
    positive_habits: List[str]
    negative_patterns: List[str]
    created_at: datetime

    class Config:
        from_attributes = True
