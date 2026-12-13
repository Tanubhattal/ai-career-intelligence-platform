from sqlalchemy import Column, Integer, String, Text, JSON, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=True)
    raw_text = Column(Text, nullable=False)
    
    # Structured sections: personal_info, education, experience, projects, skills, certifications
    structured_data = Column(JSON, nullable=False, default={})
    parsed_skills = Column(JSON, nullable=False, default=[])
    
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="resumes")
    matches = relationship("MatchAnalysis", back_populates="resume", cascade="all, delete-orphan")
