from pydantic import BaseModel, ConfigDict
from typing import List, Dict, Any, Optional
from datetime import datetime

class PersonalInfo(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None

class EducationItem(BaseModel):
    degree: Optional[str] = None
    institution: Optional[str] = None
    location: Optional[str] = None
    dates: Optional[str] = None
    cgpa: Optional[str] = None

class ExperienceItem(BaseModel):
    role: Optional[str] = None
    company: Optional[str] = None
    duration: Optional[str] = None
    location: Optional[str] = None
    highlights: List[str] = []

class ProjectItem(BaseModel):
    title: Optional[str] = None
    technologies: List[str] = []
    description: Optional[str] = None
    highlights: List[str] = []

class ParsedResumeSchema(BaseModel):
    personal_info: PersonalInfo = PersonalInfo()
    education: List[EducationItem] = []
    experience: List[ExperienceItem] = []
    projects: List[ProjectItem] = []
    skills: List[str] = []
    certifications: List[str] = []
    raw_text_length: int = 0

class ResumeResponse(BaseModel):
    id: int
    user_id: int
    filename: str
    structured_data: Dict[str, Any]
    parsed_skills: List[str]
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
