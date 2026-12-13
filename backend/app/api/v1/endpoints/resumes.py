import os
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.config import settings
from app.core.responsible_ai import responsible_ai
from app.core.seed import SAMPLE_RESUMES
from app.models.user import User
from app.models.resume import Resume
from app.schemas.resume import ResumeResponse
from app.services.resume_parser import resume_parser
from app.rag.rag_service import rag_service
from app.api.v1.endpoints.deps import get_current_or_demo_user

router = APIRouter()


class ResumeTextRequest(BaseModel):
    filename: str = "Pasted_Resume.txt"
    text: str


@router.post("/upload", response_model=ResumeResponse)
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    if not file.filename or not file.filename.lower().endswith(('.pdf', '.docx', '.txt')):
        raise HTTPException(status_code=400, detail="Only PDF, DOCX, and TXT files are supported")

    content = await file.read()
    if len(content) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File size exceeds 10MB limit")

    raw_text = resume_parser.extract_text_from_pdf(content, file.filename)
    if not raw_text or len(raw_text.strip()) < 15:
        raise HTTPException(status_code=422, detail="Failed to extract readable text from resume file")

    sanitized_text = responsible_ai.sanitize_resume_data(raw_text)

    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    safe_name = os.path.basename(file.filename)
    file_path = os.path.join(settings.UPLOAD_DIR, f"{current_user.id}_{safe_name}")
    with open(file_path, "wb") as f:
        f.write(content)

    structured = resume_parser.parse_resume_text(sanitized_text)
    parsed_skills = structured.get("skills", [])

    new_resume = Resume(
        user_id=current_user.id,
        filename=safe_name,
        file_path=file_path,
        raw_text=sanitized_text,
        structured_data=structured,
        parsed_skills=parsed_skills
    )
    db.add(new_resume)
    db.commit()
    db.refresh(new_resume)

    rag_service.index_resume(new_resume.id, structured)
    return new_resume


@router.post("/parse-text", response_model=ResumeResponse)
def parse_pasted_resume(
    req: ResumeTextRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    if not req.text or len(req.text.strip()) < 15:
        raise HTTPException(status_code=422, detail="Please enter at least 15 characters of resume text")

    sanitized_text = responsible_ai.sanitize_resume_data(req.text)
    structured = resume_parser.parse_resume_text(sanitized_text)
    parsed_skills = structured.get("skills", [])

    new_resume = Resume(
        user_id=current_user.id,
        filename=req.filename or "Pasted_Resume.txt",
        file_path="",
        raw_text=sanitized_text,
        structured_data=structured,
        parsed_skills=parsed_skills
    )
    db.add(new_resume)
    db.commit()
    db.refresh(new_resume)

    rag_service.index_resume(new_resume.id, structured)
    return new_resume


@router.post("/sample/{sample_id}", response_model=ResumeResponse)
def load_sample_resume(
    sample_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    item = SAMPLE_RESUMES.get(sample_id, SAMPLE_RESUMES[1])
    structured = resume_parser.parse_resume_text(item["text"])

    new_resume = Resume(
        user_id=current_user.id,
        filename=item["filename"],
        file_path="",
        raw_text=item["text"],
        structured_data=structured,
        parsed_skills=structured.get("skills", [])
    )
    db.add(new_resume)
    db.commit()
    db.refresh(new_resume)

    rag_service.index_resume(new_resume.id, structured)
    return new_resume


@router.get("/", response_model=List[ResumeResponse])
def get_user_resumes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    return (
        db.query(Resume)
        .filter(Resume.user_id == current_user.id)
        .order_by(Resume.id.desc())
        .all()
    )


@router.get("/{resume_id}", response_model=ResumeResponse)
def get_resume_by_id(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
    if not resume:
        resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    return resume


@router.delete("/{resume_id}")
def delete_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    db.delete(resume)
    db.commit()
    return {"status": "deleted", "id": resume_id}
