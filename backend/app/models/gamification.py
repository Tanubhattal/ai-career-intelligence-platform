from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class UserAchievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    
    xp_points = Column(Integer, default=150)
    level = Column(Integer, default=1) # Level 1-50
    current_streak = Column(Integer, default=3) # Days consecutive
    longest_streak = Column(Integer, default=7)
    mindfulness_minutes = Column(Integer, default=45)
    
    unlocked_badges = Column(JSON, default=list) # e.g. [{"id": "b1", "name": "First Step", "icon": "🌟"}]
    active_challenges = Column(JSON, default=list) # e.g. [{"id": "c1", "title": "3 Days Breathing", "progress": 2, "total": 3}]
    completed_missions = Column(JSON, default=list)
    
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="achievements")
