from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class MeditationTrack(Base):
    __tablename__ = "meditation_tracks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String, nullable=False, index=True) # Sleep, Stress Relief, Anxiety Relief, Focus, Soundscapes
    duration_minutes = Column(Integer, nullable=False) # 5, 10, 15
    audio_url = Column(String, nullable=True)
    ambient_type = Column(String, default="Rain") # Rain, Ocean, Forest, Nature, Binaural
    instructor = Column(String, default="MindSeren AI Guide")
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class MeditationHistory(Base):
    __tablename__ = "meditation_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    track_id = Column(Integer, ForeignKey("meditation_tracks.id"), nullable=False)
    completed_minutes = Column(Integer, default=5)
    finished = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
