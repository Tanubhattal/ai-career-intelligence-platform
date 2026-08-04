from sqlalchemy import Column, Integer, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Dynamic personalized output blocks
    meditation_plan = Column(JSON, default=dict) # Title, duration, schedule
    breathing_exercise = Column(JSON, default=dict) # Technique (e.g., 4-7-8, Box Breathing), duration
    music_recommendations = Column(JSON, default=list) # Ambient soundscapes & frequencies
    daily_routine = Column(JSON, default=list) # Morning, afternoon, evening activities
    focus_exercise = Column(JSON, default=dict) # Pomodoro schedule, focus sound
    sleep_improvement_plan = Column(JSON, default=dict) # Bedtime ritual, wind-down sound
    hydration_reminder = Column(JSON, default=dict) # Daily target & intervals
    digital_detox_plan = Column(JSON, default=dict) # Screen-free windows & tips
    mindfulness_activities = Column(JSON, default=list) # Micro-mindfulness prompts
    yoga_recommendations = Column(JSON, default=list) # Asanas & stretch sequences
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="recommendations")
