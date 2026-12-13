from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from app.core.database import get_db
from app.models.user import User
from app.models.resume import Resume
from app.models.job import JobDescription
from app.models.match import MatchAnalysis
from app.schemas.match import MatchRequest, MatchResponse, ScoreBreakdownSchema, XAIExplanationSchema
from app.services.matching_engine import matching_engine
from app.api.v1.endpoints.deps import get_current_or_demo_user

router = APIRouter()


def _resolve_resume(db: Session, resume_id: int, current_user: User) -> Resume:
    resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
    if not resume:
        resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.id.desc()).first()
    if not resume:
        resume = db.query(Resume).order_by(Resume.id.desc()).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found. Please upload or load a resume first.")
    return resume


@router.post("/analyze", response_model=MatchResponse)
def analyze_match(
    match_in: MatchRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    resume = _resolve_resume(db, match_in.resume_id, current_user)

    job = db.query(JobDescription).filter(JobDescription.id == match_in.job_id).first()
    if not job:
        job = db.query(JobDescription).order_by(JobDescription.id.asc()).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job description not found")

    result = matching_engine.calculate_match(
        resume_data=resume.structured_data,
        job_data=job.structured_data,
        weights=match_in.weights
    )

    new_match = MatchAnalysis(
        user_id=current_user.id,
        resume_id=resume.id,
        job_id=job.id,
        overall_score=result["overall_score"],
        skill_score=result["skill_score"],
        semantic_score=result["semantic_score"],
        experience_score=result["experience_score"],
        education_score=result["education_score"],
        keyword_score=result["keyword_score"],
        project_score=result["project_score"],
        ats_score=result["ats_score"],
        matching_skills=result["matching_skills"],
        missing_skills=result["missing_skills"],
        explanation_json=result["explanation"]
    )
    db.add(new_match)
    db.commit()
    db.refresh(new_match)

    scores_schema = ScoreBreakdownSchema(
        overall_score=new_match.overall_score,
        skill_score=new_match.skill_score,
        semantic_score=new_match.semantic_score,
        experience_score=new_match.experience_score,
        education_score=new_match.education_score,
        keyword_score=new_match.keyword_score,
        project_score=new_match.project_score,
        ats_score=new_match.ats_score
    )

    explanation_schema = XAIExplanationSchema(
        strong_points=new_match.explanation_json.get("strong_points", []),
        weak_points=new_match.explanation_json.get("weak_points", []),
        scoring_breakdown=new_match.explanation_json.get("scoring_breakdown", {})
    )

    return MatchResponse(
        id=new_match.id,
        resume_id=new_match.resume_id,
        job_id=new_match.job_id,
        scores=scores_schema,
        matching_skills=new_match.matching_skills,
        missing_skills=new_match.missing_skills,
        explanation=explanation_schema,
        created_at=new_match.created_at
    )


@router.get("/recommendations/{resume_id}")
def recommend_jobs_for_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
) -> List[Dict[str, Any]]:
    resume = _resolve_resume(db, resume_id, current_user)
    jobs = db.query(JobDescription).order_by(JobDescription.id.asc()).limit(10).all()

    recommendations = []
    seen_titles = set()
    for job in jobs:
        key = (job.title, job.company)
        if key in seen_titles:
            continue
        seen_titles.add(key)

        res = matching_engine.calculate_match(resume.structured_data, job.structured_data)
        recommendations.append({
            "job_id": job.id,
            "title": job.title,
            "company": job.company,
            "overall_score": res["overall_score"],
            "skill_score": res["skill_score"],
            "ats_score": res["ats_score"],
            "matching_skills": res["matching_skills"][:6],
            "missing_skills": res["missing_skills"][:4],
        })

    recommendations.sort(key=lambda x: x["overall_score"], reverse=True)
    return recommendations


@router.get("/history", response_model=List[MatchResponse])
def get_match_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    matches = (
        db.query(MatchAnalysis)
        .filter(MatchAnalysis.user_id == current_user.id)
        .order_by(MatchAnalysis.created_at.desc())
        .limit(20)
        .all()
    )
    responses = []
    for m in matches:
        scores_schema = ScoreBreakdownSchema(
            overall_score=m.overall_score,
            skill_score=m.skill_score,
            semantic_score=m.semantic_score,
            experience_score=m.experience_score,
            education_score=m.education_score,
            keyword_score=m.keyword_score,
            project_score=m.project_score,
            ats_score=m.ats_score
        )
        explanation_schema = XAIExplanationSchema(
            strong_points=m.explanation_json.get("strong_points", []),
            weak_points=m.explanation_json.get("weak_points", []),
            scoring_breakdown=m.explanation_json.get("scoring_breakdown", {})
        )
        responses.append(MatchResponse(
            id=m.id,
            resume_id=m.resume_id,
            job_id=m.job_id,
            scores=scores_schema,
            matching_skills=m.matching_skills,
            missing_skills=m.missing_skills,
            explanation=explanation_schema,
            created_at=m.created_at
        ))
    return responses


@router.get("/{match_id}", response_model=MatchResponse)
def get_match_by_id(
    match_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    m = db.query(MatchAnalysis).filter(MatchAnalysis.id == match_id, MatchAnalysis.user_id == current_user.id).first()
    if not m:
        raise HTTPException(status_code=404, detail="Match evaluation not found")

    scores_schema = ScoreBreakdownSchema(
        overall_score=m.overall_score,
        skill_score=m.skill_score,
        semantic_score=m.semantic_score,
        experience_score=m.experience_score,
        education_score=m.education_score,
        keyword_score=m.keyword_score,
        project_score=m.project_score,
        ats_score=m.ats_score
    )
    explanation_schema = XAIExplanationSchema(
        strong_points=m.explanation_json.get("strong_points", []),
        weak_points=m.explanation_json.get("weak_points", []),
        scoring_breakdown=m.explanation_json.get("scoring_breakdown", {})
    )
    return MatchResponse(
        id=m.id,
        resume_id=m.resume_id,
        job_id=m.job_id,
        scores=scores_schema,
        matching_skills=m.matching_skills,
        missing_skills=m.missing_skills,
        explanation=explanation_schema,
        created_at=m.created_at
    )
