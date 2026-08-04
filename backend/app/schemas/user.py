from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserProfileUpdate(BaseModel):
    age: Optional[int] = None
    gender: Optional[str] = None
    occupation: Optional[str] = None
    sleep_hours: Optional[float] = None
    stress_level: Optional[int] = None
    working_hours: Optional[float] = None
    exercise_frequency: Optional[str] = None
    lifestyle: Optional[str] = None
    mental_health_goals: Optional[List[str]] = None
    preferred_meditation_time: Optional[str] = None
    preferred_relaxation_activities: Optional[List[str]] = None

class UserResponse(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime
    age: Optional[int] = None
    gender: Optional[str] = None
    occupation: Optional[str] = None
    sleep_hours: float
    stress_level: int
    working_hours: float
    exercise_frequency: str
    lifestyle: str
    mental_health_goals: List[str] = []
    preferred_meditation_time: str
    preferred_relaxation_activities: List[str] = []

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
