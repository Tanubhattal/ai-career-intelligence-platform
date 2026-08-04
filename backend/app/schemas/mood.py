from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class MoodLogCreate(BaseModel):
    mood_rating: int # 1 to 10
    emotions: List[str] = []
    triggers: List[str] = []
    notes: Optional[str] = ""

class MoodLogResponse(BaseModel):
    id: int
    user_id: int
    mood_rating: int
    emotions: List[str]
    triggers: List[str]
    notes: Optional[str]
    sentiment_score: float
    stress_score: float
    burnout_risk: str
    wellness_score: float
    confidence_score: float
    created_at: datetime

    class Config:
        from_attributes = True

class MoodAnalysisRequest(BaseModel):
    text: Optional[str] = ""
    voice_note_transcript: Optional[str] = ""
    feeling_type: Optional[str] = ""

class MoodAnalysisResult(BaseModel):
    sentiment_score: float
    dominant_emotion: str
    emotions_breakdown: dict
    stress_score: float
    mental_wellness_score: float
    burnout_risk: str
    depression_risk_index: float
    anxiety_level: str
    confidence_score: float
