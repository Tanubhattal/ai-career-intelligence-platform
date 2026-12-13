from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.seed import SAMPLE_JOBS
from app.models.job import JobDescription
from app.schemas.job import JobAnalyzeRequest, JobResponse
from app.services.job_analyzer import job_analyzer
from app.rag.rag_service import rag_service

router = APIRouter()


@router.post("/analyze", response_model=JobResponse)
def analyze_job(job_in: JobAnalyzeRequest, db: Session = Depends(get_db)):
    if not job_in.description_text or len(job_in.description_text.strip()) < 10:
        raise HTTPException(status_code=422, detail="Job description text is too short to analyze")

    parsed = job_analyzer.analyze_job_description(
        title=job_in.title,
        description_text=job_in.description_text,
        company=job_in.company or "Target Company"
    )

    new_job = JobDescription(
        title=parsed["title"],
        company=parsed["company"],
        description_text=job_in.description_text,
        required_skills=parsed["required_skills"],
        preferred_skills=parsed["preferred_skills"],
        experience_years=parsed["experience_years"],
        degree_requirements=parsed["degree_requirements"],
        structured_data=parsed
    )
    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    rag_service.index_job(new_job.id, parsed)
    return new_job


@router.post("/sample/{sample_id}", response_model=JobResponse)
def load_sample_job(sample_id: int, db: Session = Depends(get_db)):
    item = SAMPLE_JOBS.get(sample_id, SAMPLE_JOBS[1])
    parsed = job_analyzer.analyze_job_description(item["title"], item["text"], item["company"])

    new_job = JobDescription(
        title=parsed["title"],
        company=parsed["company"],
        description_text=item["text"],
        required_skills=parsed["required_skills"],
        preferred_skills=parsed["preferred_skills"],
        experience_years=parsed["experience_years"],
        degree_requirements=parsed["degree_requirements"],
        structured_data=parsed
    )
    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    rag_service.index_job(new_job.id, parsed)
    return new_job


@router.get("/", response_model=List[JobResponse])
def list_jobs(db: Session = Depends(get_db)):
    return db.query(JobDescription).order_by(JobDescription.id.asc()).all()


@router.get("/{job_id}", response_model=JobResponse)
def get_job(job_id: int, db: Session = Depends(get_db)):
    job = db.query(JobDescription).filter(JobDescription.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job description not found")
    return job
