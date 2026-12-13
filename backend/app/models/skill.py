from sqlalchemy import Column, Integer, String, JSON, Float
from app.core.database import Base

class SkillTaxonomy(Base):
    __tablename__ = "skill_taxonomy"

    id = Column(Integer, primary_key=True, index=True)
    canonical_name = Column(String, unique=True, index=True, nullable=False)
    category = Column(String, index=True, nullable=False)  # Languages, Frameworks, Databases, Cloud/DevOps, AI/ML, Soft Skills
    aliases = Column(JSON, nullable=False, default=[])
    importance_weight = Column(Float, default=1.0)
