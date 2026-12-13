from sqlalchemy import Column, Integer, String, Text, JSON, DateTime, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class JobDescription(Base):
    __tablename__ = "job_descriptions"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False, index=True)
    company = Column(String, nullable=True)
    description_text = Column(Text, nullable=False)
    
    required_skills = Column(JSON, nullable=False, default=[])
    preferred_skills = Column(JSON, nullable=False, default=[])
    experience_years = Column(Float, default=0.0)
    degree_requirements = Column(String, nullable=True)
    structured_data = Column(JSON, nullable=False, default={})
    
    created_at = Column(DateTime, default=datetime.utcnow)

    matches = relationship("MatchAnalysis", back_populates="job", cascade="all, delete-orphan")
