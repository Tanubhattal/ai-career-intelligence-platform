import re
from typing import Dict, Any, List, Tuple
from app.services.skill_extractor import skill_extractor


class JobAnalyzerService:
    def analyze_job_description(self, title: str, description_text: str, company: str = "Target Company") -> Dict[str, Any]:
        if not description_text or not description_text.strip():
            return {
                "title": title,
                "company": company,
                "description_text": "",
                "required_skills": [],
                "preferred_skills": [],
                "experience_years": 0.0,
                "degree_requirements": "Bachelor's Degree",
                "responsibilities": [],
                "technologies": []
            }

        all_extracted_skills = skill_extractor.extract_skills_from_text(description_text)
        required_skills, preferred_skills = self._separate_required_preferred(description_text, all_extracted_skills)
        exp_years = self._extract_experience_years(description_text)
        degree_req = self._extract_degree_requirements(description_text)
        responsibilities = self._extract_responsibilities(description_text)

        return {
            "title": title,
            "company": company,
            "description_text": description_text,
            "required_skills": required_skills,
            "preferred_skills": preferred_skills,
            "experience_years": exp_years,
            "degree_requirements": degree_req,
            "responsibilities": responsibilities,
            "technologies": all_extracted_skills
        }

    def _separate_required_preferred(self, text: str, all_skills: List[str]) -> Tuple[List[str], List[str]]:
        required: List[str] = []
        preferred: List[str] = []

        lines = text.split("\n")
        in_preferred = False

        for line in lines:
            line_l = line.lower()
            if any(kw in line_l for kw in ["required", "must have", "requirements", "minimum qualifications"]):
                if not any(pk in line_l for pk in ["preferred", "nice to have", "bonus"]):
                    in_preferred = False
            if any(kw in line_l for kw in ["nice to have", "preferred", "bonus", "plus", "desired", "good to have"]):
                in_preferred = True

            # Also handle single-paragraph job descriptions with inline "Preferred skills: ..."
            if "preferred" in line_l and ("required" in line_l or "requirements" in line_l):
                split_idx = line_l.find("preferred")
                req_part = line[:split_idx]
                pref_part = line[split_idx:]
                for s in skill_extractor.extract_skills_from_text(req_part):
                    if s not in required:
                        required.append(s)
                for s in skill_extractor.extract_skills_from_text(pref_part):
                    if s not in required and s not in preferred:
                        preferred.append(s)
                continue

            line_skills = skill_extractor.extract_skills_from_text(line)
            for s in line_skills:
                if in_preferred:
                    if s not in preferred and s not in required:
                        preferred.append(s)
                else:
                    if s not in required:
                        required.append(s)

        if not preferred and len(required) > 5:
            split_at = max(3, int(len(required) * 0.7))
            preferred = required[split_at:]
            required = required[:split_at]

        return required, preferred

    def _extract_experience_years(self, text: str) -> float:
        match = re.search(r'(\d+)\+?\s*(?:-\s*\d+)?\s*years?', text, re.IGNORECASE)
        if match:
            try:
                return float(match.group(1))
            except ValueError:
                pass
        if "entry level" in text.lower() or "fresher" in text.lower() or "0-1" in text.lower():
            return 0.5
        return 1.5

    def _extract_degree_requirements(self, text: str) -> str:
        text_l = text.lower()
        if "phd" in text_l or "ph.d" in text_l:
            return "Ph.D. in Data Science, Statistics, Computer Science, or related field"
        if "master" in text_l or "m.s." in text_l or "m.tech" in text_l:
            return "Master's Degree in Analytics, Data Science, Computer Science, or related field"
        return "Bachelor's Degree in Data Analytics, Computer Science, Statistics, Engineering, or equivalent experience"

    def _extract_responsibilities(self, text: str) -> List[str]:
        responsibilities = []
        action_verbs = [
            "analyze", "analyse", "build", "design", "develop", "create", "maintain",
            "deploy", "lead", "clean", "visualize", "report", "track", "collaborate",
            "query", "automate", "monitor", "conduct", "optimize"
        ]
        for line in text.split("\n"):
            line_s = line.strip()
            if not line_s:
                continue
            if line_s.startswith(("-", "•", "*")) and len(line_s) > 15:
                responsibilities.append(line_s.lstrip("-•* ").strip())
            else:
                for sent in re.split(r'\.\s+', line_s):
                    sent_c = sent.strip().rstrip(".")
                    if 20 < len(sent_c) < 180 and any(re.search(r'\b' + v + r'\b', sent_c.lower()) for v in action_verbs):
                        if sent_c not in responsibilities:
                            responsibilities.append(sent_c)

        return responsibilities[:6]


job_analyzer = JobAnalyzerService()
