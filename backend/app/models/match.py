from sqlalchemy import Column, Integer, Float, JSON, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class MatchAnalysis(Base):
    __tablename__ = "match_analyses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False)
    job_id = Column(Integer, ForeignKey("job_descriptions.id"), nullable=False)

    overall_score = Column(Float, nullable=False)
    skill_score = Column(Float, nullable=False)
    semantic_score = Column(Float, nullable=False)
    experience_score = Column(Float, nullable=False)
    education_score = Column(Float, nullable=False)
    keyword_score = Column(Float, nullable=False)
    project_score = Column(Float, nullable=False)
    ats_score = Column(Float, nullable=False)

    matching_skills = Column(JSON, nullable=False, default=[])
    missing_skills = Column(JSON, nullable=False, default=[])
    explanation_json = Column(JSON, nullable=False, default={})

    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="matches")
    resume = relationship("Resume", back_populates="matches")
    job = relationship("JobDescription", back_populates="matches")
