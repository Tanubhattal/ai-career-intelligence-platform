from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class DynamicRecommendationResponse(BaseModel):
    id: Optional[int] = None
    meditation_plan: Dict[str, Any]
    breathing_exercise: Dict[str, Any]
    music_recommendations: List[Dict[str, Any]]
    daily_routine: List[Dict[str, Any]]
    focus_exercise: Dict[str, Any]
    sleep_improvement_plan: Dict[str, Any]
    hydration_reminder: Dict[str, Any]
    digital_detox_plan: Dict[str, Any]
    mindfulness_activities: List[Dict[str, Any]]
    yoga_recommendations: List[Dict[str, Any]]

class ChatMessageCreate(BaseModel):
    message: str

class ChatMessageResponse(BaseModel):
    id: int
    sender: str
    message: str
    sentiment_detected: Optional[str]
    suggested_action: Optional[str]
    crisis_flag: str
    timestamp: Any
