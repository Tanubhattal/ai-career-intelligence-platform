import numpy as np
from typing import Dict, Any, List

class FeatureEngineeringPipeline:
    def extract_features(self, resume_data: Dict[str, Any], job_data: Dict[str, Any], match_scores: Dict[str, Any]) -> List[float]:
        """
        Extracts 10 numerical features for ML classification & match score calibration.
        """
        res_skills = set(resume_data.get("skills", []))
        req_skills = set(job_data.get("required_skills", []))
        pref_skills = set(job_data.get("preferred_skills", []))

        # 1. Skill overlap ratio
        all_job = req_skills.union(pref_skills)
        skill_overlap_ratio = float(len(res_skills.intersection(all_job)) / max(1, len(all_job)))

        # 2. Required skill coverage ratio
        required_skill_coverage = float(len(res_skills.intersection(req_skills)) / max(1, len(req_skills)))

        # 3. Preferred skill coverage ratio
        preferred_skill_coverage = float(len(res_skills.intersection(pref_skills)) / max(1, len(pref_skills))) if pref_skills else 1.0

        # 4. Experience similarity (score / 100)
        exp_similarity = float(match_scores.get("experience_score", 70.0) / 100.0)

        # 5. Education match (score / 100)
        edu_match = float(match_scores.get("education_score", 80.0) / 100.0)

        # 6. Project relevance (score / 100)
        proj_relevance = float(match_scores.get("project_score", 75.0) / 100.0)

        # 7. Keyword density (score / 100)
        kw_density = float(match_scores.get("keyword_score", 70.0) / 100.0)

        # 8. Semantic similarity (score / 100)
        sem_similarity = float(match_scores.get("semantic_score", 75.0) / 100.0)

        # 9. Years of experience delta
        req_exp = job_data.get("experience_years", 2.0)
        cand_exp = float(len(resume_data.get("experience", [])) * 1.5)
        exp_delta = float(cand_exp - req_exp)

        # 10. Certification relevance
        cert_count = len(resume_data.get("certifications", []))
        cert_relevance = float(min(1.0, cert_count * 0.5))

        return [
            skill_overlap_ratio,
            required_skill_coverage,
            preferred_skill_coverage,
            exp_similarity,
            edu_match,
            proj_relevance,
            kw_density,
            sem_similarity,
            exp_delta,
            cert_relevance
        ]

feature_pipeline = FeatureEngineeringPipeline()
