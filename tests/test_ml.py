from app.ml.feature_engineering import feature_pipeline
from app.ml.embeddings import embedding_service

def test_feature_engineering_extraction():
    resume_data = {"skills": ["python", "fastapi"], "experience": [{}], "certifications": ["AWS Certified"]}
    job_data = {"required_skills": ["python", "fastapi", "docker"], "preferred_skills": ["aws"], "experience_years": 2.0}
    match_scores = {"experience_score": 80.0, "education_score": 90.0, "project_score": 85.0, "keyword_score": 75.0, "semantic_score": 80.0}

    features = feature_pipeline.extract_features(resume_data, job_data, match_scores)
    assert len(features) == 10
    assert 0.0 <= features[0] <= 1.0  # Skill overlap ratio

def test_embedding_cosine_similarity():
    vec1 = embedding_service.get_embedding("Python FastAPI backend developer with machine learning experience")
    vec2 = embedding_service.get_embedding("Backend engineer experienced in Python microservices and ML models")
    sim = embedding_service.compute_cosine_similarity(vec1, vec2)
    assert sim >= 0.0


if __name__ == "__main__":
    test_feature_engineering_extraction()
    test_embedding_cosine_similarity()
    print("All ML tests PASSED!")

