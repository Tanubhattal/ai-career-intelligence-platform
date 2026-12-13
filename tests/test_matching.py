from app.services.matching_engine import matching_engine

def test_hybrid_matching_score_calculation():
    resume_data = {
        "skills": ["python", "fastapi", "react", "postgresql", "scikit-learn"],
        "experience": [{"role": "Software Engineer", "company": "Tech Corp", "highlights": ["Built REST APIs"]}],
        "education": [{"degree": "Bachelor of Technology", "institution": "University"}],
        "projects": [{"title": "AI Platform", "technologies": ["python", "fastapi"]}]
    }

    job_data = {
        "title": "Senior AI Backend Engineer",
        "required_skills": ["python", "fastapi", "postgresql", "docker"],
        "preferred_skills": ["scikit-learn", "aws"],
        "experience_years": 2.0,
        "degree_requirements": "Bachelor's Degree",
        "description_text": "We require a Senior AI Backend Engineer proficient in Python, FastAPI, PostgreSQL, and Docker."
    }

    result = matching_engine.calculate_match(resume_data, job_data)
    
    assert "overall_score" in result
    assert "skill_score" in result
    assert "semantic_score" in result
    assert "matching_skills" in result
    assert "missing_skills" in result
    assert result["overall_score"] > 50.0
    assert "python" in result["matching_skills"]
    assert "docker" in result["missing_skills"]

if __name__ == "__main__":
    test_hybrid_matching_score_calculation()
    print("All hybrid matching tests PASSED!")

