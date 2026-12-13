from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from app.core.database import get_db
from app.models.user import User
from app.models.resume import Resume
from app.models.job import JobDescription
from app.schemas.skills import SkillGapResponse, SkillPriorityItem
from app.services.skill_extractor import skill_extractor
from app.api.v1.endpoints.deps import get_current_or_demo_user

router = APIRouter()


@router.get("/taxonomy")
def get_skill_taxonomy() -> Dict[str, Any]:
    by_category: Dict[str, List[str]] = {}
    for item in skill_extractor.taxonomy:
        cat = item.get("category", "General")
        by_category.setdefault(cat, []).append(item["canonical_name"])
    return {
        "total_canonical_skills": len(skill_extractor.taxonomy),
        "categories": by_category
    }


def _compute_gaps(resume: Resume, job: JobDescription) -> SkillGapResponse:
    res_skills = [skill_extractor.normalize_skill(s) for s in resume.structured_data.get("skills", [])]
    req_skills = [skill_extractor.normalize_skill(s) for s in job.structured_data.get("required_skills", [])]
    pref_skills = [skill_extractor.normalize_skill(s) for s in job.structured_data.get("preferred_skills", [])]

    possessed = sorted(list(set(res_skills)))
    all_job = sorted(list(set(req_skills + pref_skills)))
    missing = sorted(list(set(all_job) - set(possessed)))

    critical = [s for s in missing if s in req_skills[:4]]
    high = [s for s in missing if s in req_skills[4:]]
    medium = [s for s in missing if s in pref_skills[:3]]
    low = [s for s in missing if s in pref_skills[3:]]

    priorities: List[SkillPriorityItem] = []
    for s in critical:
        cat = skill_extractor.canonical_to_category.get(s, "Core Tech")
        priorities.append(SkillPriorityItem(
            skill_name=s,
            category=cat,
            priority="Critical",
            reason=f"Core required skill for '{job.title}' ({job.company}).",
            recommended_resource=f"Hands-on {s.upper() if len(s) <= 3 else s.title()} Applied Project & Documentation"
        ))
    for s in high:
        cat = skill_extractor.canonical_to_category.get(s, "Core Tech")
        priorities.append(SkillPriorityItem(
            skill_name=s,
            category=cat,
            priority="High",
            reason="Required technical stack dependency listed in role qualifications.",
            recommended_resource=f"Practical {s.title()} Case Studies & Exercises"
        ))
    for s in medium:
        cat = skill_extractor.canonical_to_category.get(s, "Bonus Tech")
        priorities.append(SkillPriorityItem(
            skill_name=s,
            category=cat,
            priority="Medium",
            reason="Preferred skill that strengthens candidate competitiveness.",
            recommended_resource=f"Guided {s.title()} Fundamentals Lab"
        ))
    for s in low:
        cat = skill_extractor.canonical_to_category.get(s, "Bonus Tech")
        priorities.append(SkillPriorityItem(
            skill_name=s,
            category=cat,
            priority="Low",
            reason="Nice-to-have ecosystem tool for advanced workflows.",
            recommended_resource=f"Intro to {s.title()} Overview"
        ))

    return SkillGapResponse(
        resume_id=resume.id,
        job_id=job.id,
        possessed_skills=possessed,
        required_skills=all_job,
        missing_skills=missing,
        critical_missing=critical,
        high_priority_missing=high,
        medium_priority_missing=medium,
        low_priority_missing=low,
        skill_priorities=priorities
    )


@router.get("/gaps/{resume_id}", response_model=SkillGapResponse)
def get_skill_gaps_default_job(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.id.desc()).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    job = db.query(JobDescription).order_by(JobDescription.id.asc()).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job description not found")
    return _compute_gaps(resume, job)


@router.get("/gaps/{resume_id}/{job_id}", response_model=SkillGapResponse)
def get_skill_gaps(
    resume_id: int,
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.id.desc()).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    job = db.query(JobDescription).filter(JobDescription.id == job_id).first()
    if not job:
        job = db.query(JobDescription).order_by(JobDescription.id.asc()).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job description not found")

    return _compute_gaps(resume, job)
