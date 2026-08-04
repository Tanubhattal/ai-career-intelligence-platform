from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class MoodLog(Base):
    __tablename__ = "mood_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    mood_rating = Column(Integer, nullable=False) # 1-10 scale
    emotions = Column(JSON, default=list) # e.g. ["Calm", "Anxious", "Inspired"]
    triggers = Column(JSON, default=list) # e.g. ["Work", "Sleep", "Health"]
    notes = Column(String, nullable=True)
    
    # AI Processed Scores
    sentiment_score = Column(Float, default=0.0) # -1.0 to +1.0
    stress_score = Column(Float, default=50.0) # 0 to 100
    burnout_risk = Column(String, default="Low") # Low, Moderate, High, Severe
    wellness_score = Column(Float, default=75.0) # 0 to 100
    confidence_score = Column(Float, default=0.9)
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="mood_logs")
