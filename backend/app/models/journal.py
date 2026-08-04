from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class JournalEntry(Base):
    __tablename__ = "journal_entries"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=True)
    content = Column(Text, nullable=False)
    voice_note_url = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    
    # AI NLP Processing Output
    sentiment_score = Column(Float, default=0.0) # -1.0 to 1.0
    dominant_emotion = Column(String, default="Neutral") # Joy, Sadness, Anxiety, Anger, Calm, Hopeful
    keywords = Column(JSON, default=list) # Extracted NLP entities & concepts
    ai_summary = Column(Text, nullable=True)
    stress_score = Column(Float, default=30.0)
    burnout_risk = Column(String, default="Low")
    depression_risk_index = Column(Float, default=10.0) # Non-medical statistical index (0-100)
    anxiety_level = Column(String, default="Mild") # Low, Mild, Moderate, Elevated
    positive_habits = Column(JSON, default=list)
    negative_patterns = Column(JSON, default=list)
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="journals")
