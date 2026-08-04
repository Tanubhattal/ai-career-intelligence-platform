from sqlalchemy import Column, Integer, String, Boolean, DateTime, Float, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Onboarding User Profile Fields
    age = Column(Integer, nullable=True)
    gender = Column(String, nullable=True)
    occupation = Column(String, nullable=True)
    sleep_hours = Column(Float, default=7.0)
    stress_level = Column(Integer, default=5) # 1-10 scale
    working_hours = Column(Float, default=8.0)
    exercise_frequency = Column(String, default="Moderate") # Low, Moderate, High
    lifestyle = Column(String, default="Balanced") # Sedentary, Active, Fast-paced
    mental_health_goals = Column(JSON, default=list) # e.g. ["Reduce Anxiety", "Improve Sleep"]
    preferred_meditation_time = Column(String, default="Morning") # Morning, Afternoon, Evening, Night
    preferred_relaxation_activities = Column(JSON, default=list)

    # Relationships
    journals = relationship("JournalEntry", back_populates="user", cascade="all, delete-orphan")
    mood_logs = relationship("MoodLog", back_populates="user", cascade="all, delete-orphan")
    recommendations = relationship("Recommendation", back_populates="user", cascade="all, delete-orphan")
    achievements = relationship("UserAchievement", back_populates="user", uselist=False, cascade="all, delete-orphan")
    chat_histories = relationship("ChatHistory", back_populates="user", cascade="all, delete-orphan")
    notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")
    reports = relationship("WellnessReport", back_populates="user", cascade="all, delete-orphan")
