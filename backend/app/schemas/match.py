from pydantic import BaseModel, ConfigDict
from typing import List, Dict, Any, Optional
from datetime import datetime

class ConfigurableWeightsSchema(BaseModel):
    skill_weight: float = 0.30
    semantic_weight: float = 0.25
    experience_weight: float = 0.15
    education_weight: float = 0.10
    keyword_weight: float = 0.10
    project_weight: float = 0.10

class MatchRequest(BaseModel):
    resume_id: int
    job_id: int
    weights: Optional[ConfigurableWeightsSchema] = None

class ScoreBreakdownSchema(BaseModel):
    overall_score: float
    skill_score: float
    semantic_score: float
    experience_score: float
    education_score: float
    keyword_score: float
    project_score: float
    ats_score: float

class XAIExplanationSchema(BaseModel):
    strong_points: List[str]
    weak_points: List[str]
    scoring_breakdown: Dict[str, str]

class MatchResponse(BaseModel):
    id: int
    resume_id: int
    job_id: int
    scores: ScoreBreakdownSchema
    matching_skills: List[str]
    missing_skills: List[str]
    explanation: XAIExplanationSchema
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
