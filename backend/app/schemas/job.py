from pydantic import BaseModel, ConfigDict
from typing import List, Dict, Any, Optional
from datetime import datetime

class JobAnalyzeRequest(BaseModel):
    title: str
    company: Optional[str] = "Target Company"
    description_text: str

class ParsedJobSchema(BaseModel):
    title: str
    company: Optional[str] = None
    required_skills: List[str] = []
    preferred_skills: List[str] = []
    experience_years: float = 0.0
    degree_requirements: Optional[str] = None
    responsibilities: List[str] = []
    technologies: List[str] = []

class JobResponse(BaseModel):
    id: int
    title: str
    company: Optional[str]
    description_text: str
    required_skills: List[str]
    preferred_skills: List[str]
    experience_years: float
    degree_requirements: Optional[str]
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
