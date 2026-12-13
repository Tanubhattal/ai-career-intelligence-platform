from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class SkillPriorityItem(BaseModel):
    skill_name: str
    category: str
    priority: str  # Critical, High, Medium, Low
    reason: str
    recommended_resource: Optional[str] = None

class SkillGapResponse(BaseModel):
    resume_id: int
    job_id: int
    possessed_skills: List[str]
    required_skills: List[str]
    missing_skills: List[str]
    critical_missing: List[str]
    high_priority_missing: List[str]
    medium_priority_missing: List[str]
    low_priority_missing: List[str]
    skill_priorities: List[SkillPriorityItem]
