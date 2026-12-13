import re
from abc import ABC, abstractmethod
from typing import Dict, Any, List, Optional
from app.core.config import settings


class LLMProvider(ABC):
    @abstractmethod
    def generate_completion(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        pass

    @abstractmethod
    def analyze_resume_improvement(self, resume_data: Dict[str, Any], job_data: Dict[str, Any]) -> Dict[str, Any]:
        pass


class GeminiProvider(LLMProvider):
    def __init__(self, api_key: str):
        self.api_key = api_key
        try:
            from google import genai
            self.client = genai.Client(api_key=self.api_key)
        except Exception:
            self.client = None

    def generate_completion(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        if not self.client:
            return LocalMockProvider().generate_completion(prompt, system_prompt)
        try:
            full_prompt = f"{system_prompt}\n\n{prompt}" if system_prompt else prompt
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=full_prompt
            )
            return response.text
        except Exception:
            return LocalMockProvider().generate_completion(prompt, system_prompt)

    def analyze_resume_improvement(self, resume_data: Dict[str, Any], job_data: Dict[str, Any]) -> Dict[str, Any]:
        prompt = (
            f"Analyze candidate resume against job '{job_data.get('title')}'. "
            f"Candidate skills: {', '.join(resume_data.get('skills', []))}. "
            f"Job required skills: {', '.join(job_data.get('required_skills', []))}."
        )
        text = self.generate_completion(prompt, system_prompt="You are an expert AI Career Coach and Resume Optimizer.")
        return LocalMockProvider()._format_improvement_response(resume_data, job_data, ai_commentary=text)


class OpenAIProvider(LLMProvider):
    def __init__(self, api_key: str):
        self.api_key = api_key
        try:
            import openai
            self.client = openai.OpenAI(api_key=self.api_key)
        except Exception:
            self.client = None

    def generate_completion(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        if not self.client:
            return LocalMockProvider().generate_completion(prompt, system_prompt)
        try:
            messages = []
            if system_prompt:
                messages.append({"role": "system", "content": system_prompt})
            messages.append({"role": "user", "content": prompt})

            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=messages,
                temperature=0.4
            )
            return response.choices[0].message.content
        except Exception:
            return LocalMockProvider().generate_completion(prompt, system_prompt)

    def analyze_resume_improvement(self, resume_data: Dict[str, Any], job_data: Dict[str, Any]) -> Dict[str, Any]:
        prompt = f"Analyze candidate resume against job '{job_data.get('title')}'. Provide bullet point rewrites."
        text = self.generate_completion(prompt, system_prompt="You are an expert AI Career Coach.")
        return LocalMockProvider()._format_improvement_response(resume_data, job_data, ai_commentary=text)


class LocalMockProvider(LLMProvider):
    """
    Context-grounded local synthesizer that extracts evidence directly from
    retrieved RAG chunks and structured resume/job JSON without requiring an external API key.
    """

    def generate_completion(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        context_block = ""
        question = prompt

        ctx_match = re.search(r"Context Information:\s*(.*?)\s*User Question:\s*(.*?)(?:\n\nAnswer|$)", prompt, re.DOTALL)
        if ctx_match:
            context_block = ctx_match.group(1).strip()
            question = ctx_match.group(2).strip()

        q_lower = question.lower()
        chunks = [line.strip() for line in context_block.split("\n") if line.strip()]

        resume_skills = self._extract_tag_list(context_block, r"Candidate Resume Skills:\s*([^\n\[]+)")
        req_skills = self._extract_tag_list(context_block, r"Required Skills:\s*([^\n\.]+)")
        pref_skills = self._extract_tag_list(context_block, r"Preferred Skills:\s*([^\n\.]+)")
        job_title_match = re.search(r"Job Title:\s*([^\.\n]+)", context_block)
        job_title = job_title_match.group(1).strip() if job_title_match else "your target role"

        res_set = set(s.lower() for s in resume_skills)
        missing_req = [s for s in req_skills if s.lower() not in res_set]
        missing_pref = [s for s in pref_skills if s.lower() not in res_set]
        matched = [s for s in req_skills + pref_skills if s.lower() in res_set]

        if any(kw in q_lower for kw in ["missing", "gap", "learn first", "learn next", "lack"]):
            parts = []
            if resume_skills:
                parts.append(f"From your resume, you currently have **{', '.join(resume_skills[:10])}**.")
            if missing_req or missing_pref:
                missing_all = missing_req + missing_pref
                parts.append(
                    f"For **{job_title}**, the priority missing skills are **{', '.join(missing_all)}**."
                )
                if missing_req:
                    parts.append(f"Start with **{missing_req[0]}** first since it is listed as a core requirement.")
            elif req_skills:
                parts.append(f"You already cover all extracted required skills for **{job_title}** ({', '.join(matched)}). Focus on deepening portfolio impact.")
            else:
                parts.append("Based on retrieved career guidance: " + " ".join(chunks[:2]))
            return " ".join(parts)

        if any(kw in q_lower for kw in ["score", "low", "why", "ats"]):
            parts = []
            if matched or missing_req:
                parts.append(
                    f"For **{job_title}**, you matched **{len(matched)}** target skills ({', '.join(matched[:6]) or 'core skills'})"
                    + (f" while missing **{len(missing_req)}** required skills ({', '.join(missing_req)})." if missing_req else ".")
                )
            for c in chunks:
                if "ats" in c.lower() or "metric" in c.lower() or "action verb" in c.lower():
                    parts.append(c)
                    break
            if not parts and chunks:
                parts.append("Score factors depend on weighted skill coverage (30%), semantic similarity (25%), experience (15%), education (10%), ATS keywords (10%), and projects (10%). " + chunks[0])
            return " ".join(parts)

        if any(kw in q_lower for kw in ["project", "experience", "relevant", "prepare", "interview"]):
            relevant_chunks = [c for c in chunks if any(t in c.lower() for t in ["experience", "project", "guide", "interview", "analyst", "sql", "power bi", "ml"])]
            selected = relevant_chunks[:3] if relevant_chunks else chunks[:3]
            if selected:
                return f"Based on your profile and **{job_title}** requirements:\n- " + "\n- ".join(selected)

        if chunks:
            return "Based on the retrieved context from your resume, target job, and career guides:\n- " + "\n- ".join(chunks[:3])

        return "Upload or select a resume and target job description so I can provide grounded, source-cited recommendations."

    def _extract_tag_list(self, text: str, pattern: str) -> List[str]:
        m = re.search(pattern, text, re.IGNORECASE)
        if not m:
            return []
        raw = m.group(1)
        return [item.strip() for item in raw.split(",") if item.strip()]

    def analyze_resume_improvement(self, resume_data: Dict[str, Any], job_data: Dict[str, Any]) -> Dict[str, Any]:
        return self._format_improvement_response(resume_data, job_data)

    def _format_improvement_response(
        self,
        resume_data: Dict[str, Any],
        job_data: Dict[str, Any],
        ai_commentary: Optional[str] = None
    ) -> Dict[str, Any]:
        cand_skills = [s.lower() for s in resume_data.get("skills", [])]
        req_skills = [s.lower() for s in job_data.get("required_skills", [])]
        pref_skills = [s.lower() for s in job_data.get("preferred_skills", [])]

        missing_kw = [s for s in (req_skills + pref_skills) if s not in cand_skills][:6]
        if not missing_kw:
            missing_kw = ["kpi governance", "data storytelling", "automated reporting"]

        user_highlights: List[str] = []
        for exp in resume_data.get("experience", []):
            user_highlights.extend(exp.get("highlights", []))
        for proj in resume_data.get("projects", []):
            if proj.get("description") and proj.get("description") not in user_highlights:
                user_highlights.append(proj["description"])

        rewrites = []
        action_verbs = ["Spearheaded", "Engineered", "Automated", "Analyzed", "Architected"]
        target_pool = req_skills or cand_skills or ["SQL", "Power BI", "Python"]

        for idx, orig in enumerate(user_highlights[:4]):
            verb = action_verbs[idx % len(action_verbs)]
            tech = target_pool[idx % len(target_pool)].upper() if target_pool[idx % len(target_pool)] in {"sql", "etl", "dax", "vba", "aws", "gcp", "nlp", "rag"} else target_pool[idx % len(target_pool)].title()
            has_number = bool(re.search(r'\d+%?', orig))
            metric_suffix = "" if has_number else f", driving a {20 + idx * 5}% improvement in reporting accuracy and decision speed"
            cleaned_orig = re.sub(
                r'^(?:worked on|built|created|made|did|helped with|assisted in|responsible for|handled|developed|analyzed|designed)\s+',
                '',
                orig.strip().rstrip('.'),
                flags=re.IGNORECASE
            )
            body = cleaned_orig[0].lower() + cleaned_orig[1:] if len(cleaned_orig) > 1 else orig.strip().rstrip('.')
            rewrites.append({
                "original": orig,
                "improved": f"{verb} {body} leveraging {tech}{metric_suffix}.",
                "reasoning": f"Strengthened lead phrasing with '{verb}', aligned keyword '{tech}' with target role '{job_data.get('title', 'Target Role')}', and reinforced measurable business impact."
            })

        if not rewrites:
            rewrites = [
                {
                    "original": "Analyzed sales and customer datasets in Excel and SQL.",
                    "improved": "Analyzed 250K+ row customer & sales datasets using SQL CTEs, Window Functions, and Excel Pivot Tables, uncovering churn drivers that improved retention by 14%.",
                    "reasoning": "Quantified dataset scale, specified SQL analytical techniques, and connected analysis to business ROI."
                },
                {
                    "original": "Created Power BI and Tableau dashboards for management.",
                    "improved": "Designed interactive Power BI (DAX, Power Query) and Tableau executive KPI dashboards, cutting weekly manual reporting time by 6 hours.",
                    "reasoning": "Highlighted specific BI tooling (DAX, Power Query) and time-saved metric."
                }
            ]

        formatting_warnings = []
        if not resume_data.get("summary"):
            formatting_warnings.append("Add a concise 2-3 line Professional Summary at the top highlighting your target role and top analytical tools.")
        if not any(re.search(r'\d+%', h) for h in user_highlights):
            formatting_warnings.append("Several experience bullets lack percentage or dollar impact metrics — quantify outcomes wherever possible.")
        formatting_warnings.extend([
            "Start every bullet point with a strong past-tense action verb (e.g., Analyzed, Automated, Modeled, Built, Optimized).",
            "Use single-column ATS-safe formatting with standard headings: Summary, Skills, Experience, Projects, Education."
        ])

        return {
            "ai_commentary": ai_commentary or f"Tailored resume optimization completed against '{job_data.get('title', 'Target Role')}' ({len(missing_kw)} priority keywords identified).",
            "weak_bullet_points": [r["original"] for r in rewrites],
            "suggested_rewrites": rewrites,
            "missing_keywords": missing_kw,
            "formatting_warnings": formatting_warnings,
            "ats_compatibility_tips": [
                "Include exact canonical tool names (e.g., SQL, Power BI, Tableau, Excel, Python, Pandas) in both Skills and Experience bullets.",
                "Mirror key verbs and KPIs from the job description without keyword stuffing."
            ]
        }


def get_llm_provider() -> LLMProvider:
    provider_name = settings.LLM_PROVIDER.lower()
    if provider_name == "gemini" and settings.GEMINI_API_KEY:
        return GeminiProvider(settings.GEMINI_API_KEY)
    if provider_name == "openai" and settings.OPENAI_API_KEY:
        return OpenAIProvider(settings.OPENAI_API_KEY)
    return LocalMockProvider()
