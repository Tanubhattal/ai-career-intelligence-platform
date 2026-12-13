import re
from typing import Dict, Any, List, Optional, Tuple
from app.ml.embeddings import embedding_service
from app.services.skill_extractor import skill_extractor
from app.schemas.match import ConfigurableWeightsSchema


class HybridMatchingEngineService:
    def calculate_match(
        self,
        resume_data: Dict[str, Any],
        job_data: Dict[str, Any],
        weights: Optional[ConfigurableWeightsSchema] = None
    ) -> Dict[str, Any]:
        if weights is None:
            weights = ConfigurableWeightsSchema()

        w_skill = weights.skill_weight
        w_sem = weights.semantic_weight
        w_exp = weights.experience_weight
        w_edu = weights.education_weight
        w_key = weights.keyword_weight
        w_proj = weights.project_weight

        # 1. Skill Score & Matching/Missing sets
        resume_skills = [skill_extractor.normalize_skill(s) for s in resume_data.get("skills", [])]
        req_skills = [skill_extractor.normalize_skill(s) for s in job_data.get("required_skills", [])]
        pref_skills = [skill_extractor.normalize_skill(s) for s in job_data.get("preferred_skills", [])]

        resume_set = set(resume_skills)
        all_job_skills = set(req_skills + pref_skills)
        matching_skills = sorted(list(resume_set.intersection(all_job_skills)))
        missing_skills = sorted(list(all_job_skills - resume_set))

        req_matched = len(resume_set.intersection(set(req_skills)))
        req_total = max(1, len(req_skills))
        req_ratio = req_matched / req_total

        pref_matched = len(resume_set.intersection(set(pref_skills)))
        pref_total = max(1, len(pref_skills)) if pref_skills else 1
        pref_ratio = (pref_matched / pref_total) if pref_skills else 1.0

        skill_score = min(100.0, round((0.75 * req_ratio + 0.25 * pref_ratio) * 100.0, 1))

        # 2. Semantic Similarity Score
        resume_text = self._build_resume_text_representation(resume_data)
        job_text = job_data.get("description_text", "") or (
            f"{job_data.get('title', '')}. Required: {', '.join(req_skills)}. "
            f"Preferred: {', '.join(pref_skills)}. {' '.join(job_data.get('responsibilities', []))}"
        )

        emb_resume = embedding_service.get_embedding(resume_text)
        emb_job = embedding_service.get_embedding(job_text)
        sim = embedding_service.compute_cosine_similarity(emb_resume, emb_job)
        semantic_score = min(100.0, round(sim * 100.0, 1))

        # 3. Experience Match Score
        exp_score = self._calculate_experience_score(resume_data, job_data)

        # 4. Education Match Score
        edu_score = self._calculate_education_score(resume_data, job_data)

        # 5. Keyword / ATS Match Score
        keyword_score = self._calculate_keyword_ats_score(resume_text, job_text)

        # 6. Project Relevance Score
        project_score = self._calculate_project_score(resume_data.get("projects", []), job_data)

        overall_raw = (
            w_skill * skill_score +
            w_sem * semantic_score +
            w_exp * exp_score +
            w_edu * edu_score +
            w_key * keyword_score +
            w_proj * project_score
        )

        total_weight = max(0.01, w_skill + w_sem + w_exp + w_edu + w_key + w_proj)
        overall_score = round(overall_raw / total_weight, 1)
        ats_score = round(0.5 * skill_score + 0.3 * keyword_score + 0.2 * semantic_score, 1)

        strong_points, weak_points, explanation_breakdown = self._generate_xai_explanations(
            matching_skills, missing_skills, skill_score, semantic_score, exp_score, edu_score, keyword_score, project_score,
            w_skill, w_sem, w_exp, w_edu, w_key, w_proj, total_weight
        )

        return {
            "overall_score": overall_score,
            "skill_score": skill_score,
            "semantic_score": semantic_score,
            "experience_score": exp_score,
            "education_score": edu_score,
            "keyword_score": keyword_score,
            "project_score": project_score,
            "ats_score": ats_score,
            "matching_skills": matching_skills,
            "missing_skills": missing_skills,
            "explanation": {
                "strong_points": strong_points,
                "weak_points": weak_points,
                "scoring_breakdown": explanation_breakdown
            }
        }

    def _build_resume_text_representation(self, data: Dict[str, Any]) -> str:
        parts = []
        if data.get("summary"):
            parts.append(f"Summary: {data['summary']}")
        skills_str = ", ".join(data.get("skills", []))
        parts.append(f"Skills: {skills_str}")
        for exp in data.get("experience", []):
            parts.append(f"Experience: {exp.get('role')} at {exp.get('company')}. " + " ".join(exp.get("highlights", [])))
        for proj in data.get("projects", []):
            parts.append(f"Project: {proj.get('title')}. {proj.get('description')} Tech: {', '.join(proj.get('technologies', []))}")
        for edu in data.get("education", []):
            parts.append(f"Education: {edu.get('degree')} from {edu.get('institution')}")
        return "\n".join(parts)

    def _calculate_experience_score(self, resume_data: Dict[str, Any], job_data: Dict[str, Any]) -> float:
        req_exp = max(0.5, float(job_data.get("experience_years", 1.5)))
        cand_exp = float(resume_data.get("years_of_experience", 0.0))
        if cand_exp <= 0.0:
            exp_entries = resume_data.get("experience", [])
            cand_exp = len(exp_entries) * 1.5 if exp_entries else 0.5

        if cand_exp >= req_exp:
            return 95.0
        ratio = cand_exp / req_exp
        return round(max(45.0, ratio * 92.0), 1)

    def _calculate_education_score(self, resume_data: Dict[str, Any], job_data: Dict[str, Any]) -> float:
        edu_list = resume_data.get("education", [])
        if not edu_list:
            return 65.0
        req_deg = (job_data.get("degree_requirements") or "").lower()
        if "phd" in req_deg:
            has_phd = any("phd" in e.get("degree", "").lower() or "ph.d" in e.get("degree", "").lower() for e in edu_list)
            return 96.0 if has_phd else 72.0
        if "master" in req_deg:
            has_advanced = any(
                kw in e.get("degree", "").lower()
                for e in edu_list
                for kw in ["master", "m.tech", "m.s.", "m.sc", "mba", "phd"]
            )
            return 95.0 if has_advanced else 80.0
        return 95.0

    def _calculate_keyword_ats_score(self, resume_text: str, job_text: str) -> float:
        if not resume_text or not job_text:
            return 60.0
        stop_words = {"with", "and", "the", "for", "are", "you", "will", "this", "that", "from", "have", "your", "our", "seeking", "role", "work", "team"}
        res_words = set(re.findall(r'\b[a-zA-Z]{3,}\b', resume_text.lower())) - stop_words
        job_words = set(re.findall(r'\b[a-zA-Z]{3,}\b', job_text.lower())) - stop_words
        if not job_words:
            return 70.0
        overlap = res_words.intersection(job_words)
        ratio = len(overlap) / len(job_words)
        return min(100.0, round(ratio * 150.0, 1))

    def _calculate_project_score(self, projects: List[Dict[str, Any]], job_data: Dict[str, Any]) -> float:
        if not projects:
            return 55.0
        job_skills = set(
            skill_extractor.normalize_skill(s)
            for s in (job_data.get("required_skills", []) + job_data.get("preferred_skills", []))
        )
        if not job_skills:
            return 80.0

        matched_proj_tech = 0
        for p in projects:
            p_tech = set(skill_extractor.normalize_skill(t) for t in p.get("technologies", []))
            if not p_tech and p.get("description"):
                p_tech = set(skill_extractor.extract_skills_from_text(p["description"]))
            if p_tech.intersection(job_skills):
                matched_proj_tech += 1

        ratio = matched_proj_tech / len(projects)
        return min(100.0, round(65.0 + ratio * 35.0, 1))

    def _generate_xai_explanations(
        self,
        matching_skills: List[str],
        missing_skills: List[str],
        skill_score: float,
        semantic_score: float,
        exp_score: float,
        edu_score: float,
        keyword_score: float,
        project_score: float,
        w_skill: float,
        w_sem: float,
        w_exp: float,
        w_edu: float,
        w_key: float,
        w_proj: float,
        total_weight: float
    ) -> Tuple[List[str], List[str], Dict[str, str]]:
        strong_points = []
        weak_points = []

        if matching_skills:
            top_matches = ", ".join(matching_skills[:6])
            strong_points.append(f"Matched core & supporting skills ({len(matching_skills)}): {top_matches}.")
        if semantic_score >= 70:
            strong_points.append("Strong semantic alignment between resume experience/projects and target role responsibilities.")
        if exp_score >= 85:
            strong_points.append("Candidate experience duration meets or exceeds role requirements.")
        if edu_score >= 90:
            strong_points.append("Educational qualification satisfies target degree criteria.")
        if project_score >= 80:
            strong_points.append("Technical projects directly demonstrate tools required for this role.")

        if missing_skills:
            top_missing = ", ".join(missing_skills[:5])
            weak_points.append(f"Missing target skills ({len(missing_skills)}): {top_missing}.")
        if semantic_score < 65:
            weak_points.append("Resume descriptions have moderate semantic overlap with the target job description; tailor wording to role duties.")
        if exp_score < 75:
            weak_points.append("Listed years of experience are below the target role's preferred tenure.")
        if keyword_score < 70:
            weak_points.append("ATS keyword coverage can be improved by embedding exact required terms inside experience bullets.")

        if not weak_points:
            weak_points.append("No major skill gaps detected; focus on quantifying impact metrics in recent roles.")

        breakdown = {
            "skill_match": f"{round(w_skill / total_weight * 100)}% weight -> {skill_score}% ({len(matching_skills)} matched vs {len(missing_skills)} missing skills).",
            "semantic_match": f"{round(w_sem / total_weight * 100)}% weight -> {semantic_score}% cosine similarity via dense text embeddings.",
            "experience_match": f"{round(w_exp / total_weight * 100)}% weight -> {exp_score}% against required role years.",
            "education_match": f"{round(w_edu / total_weight * 100)}% weight -> {edu_score}% degree alignment.",
            "keyword_ats_match": f"{round(w_key / total_weight * 100)}% weight -> {keyword_score}% ATS keyword density.",
            "project_relevance": f"{round(w_proj / total_weight * 100)}% weight -> {project_score}% project stack overlap."
        }

        return strong_points, weak_points, breakdown


matching_engine = HybridMatchingEngineService()
