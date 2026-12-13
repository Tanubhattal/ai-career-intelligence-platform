from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.core.database import get_db
from app.models.user import User
from app.models.resume import Resume
from app.models.job import JobDescription
from app.llm.provider import get_llm_provider
from app.api.v1.endpoints.deps import get_current_or_demo_user

router = APIRouter()


class ImprovementRequest(BaseModel):
    resume_id: int
    job_id: int


@router.post("/analyze")
def analyze_resume_improvements(
    req: ImprovementRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    resume = db.query(Resume).filter(Resume.id == req.resume_id).first()
    if not resume:
        resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.id.desc()).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    job = db.query(JobDescription).filter(JobDescription.id == req.job_id).first()
    if not job:
        job = db.query(JobDescription).order_by(JobDescription.id.asc()).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job description not found")

    llm = get_llm_provider()
    analysis = llm.analyze_resume_improvement(
        resume_data=resume.structured_data,
        job_data=job.structured_data
    )

    return analysis
