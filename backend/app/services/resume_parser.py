import io
import re
from typing import Dict, Any, List
from app.services.skill_extractor import skill_extractor

try:
    import fitz  # PyMuPDF
except ImportError:
    fitz = None

try:
    import pdfplumber
except ImportError:
    pdfplumber = None


SECTION_HEADERS = {
    "summary": ["summary", "professional summary", "profile", "objective", "career objective", "about me"],
    "experience": ["experience", "work experience", "professional experience", "employment", "work history", "internships"],
    "education": ["education", "academic background", "academics", "qualifications"],
    "projects": ["projects", "key projects", "academic projects", "personal projects", "technical projects"],
    "skills": ["skills", "technical skills", "core competencies", "technologies", "tools & technologies", "tools"],
    "certifications": ["certifications", "licenses", "certificates", "awards & certifications", "achievements", "honors"],
}


class ResumeParserService:
    def extract_text_from_pdf(self, file_bytes: bytes, filename: str = "") -> str:
        if filename.lower().endswith(".txt"):
            return file_bytes.decode("utf-8", errors="ignore").strip()

        text = ""
        if fitz is not None:
            try:
                doc = fitz.open(stream=file_bytes, filetype="pdf")
                for page in doc:
                    text += page.get_text("text") + "\n"
                if text.strip():
                    return text.strip()
            except Exception:
                pass

        if pdfplumber is not None:
            try:
                with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
                    for page in pdf.pages:
                        page_text = page.extract_text()
                        if page_text:
                            text += page_text + "\n"
                if text.strip():
                    return text.strip()
            except Exception:
                pass

        try:
            return file_bytes.decode("utf-8", errors="ignore").strip()
        except Exception:
            return ""

    def parse_resume_text(self, text: str) -> Dict[str, Any]:
        if not text or not text.strip():
            return {
                "personal_info": {"name": "Candidate", "email": "", "phone": "", "location": "", "linkedin": "", "github": ""},
                "summary": "",
                "education": [],
                "experience": [],
                "projects": [],
                "skills": [],
                "categorized_skills": {},
                "certifications": [],
                "years_of_experience": 0.0,
                "raw_text_length": 0
            }

        sections = self._segment_sections(text)
        personal_info = self._extract_personal_info(text)
        summary = " ".join(sections.get("summary", [])).strip()
        education = self._extract_education(sections.get("education", []), text)
        experience = self._extract_experience(sections.get("experience", []), text)
        projects = self._extract_projects(sections.get("projects", []), text)
        skills = skill_extractor.extract_skills_from_text(text)
        categorized_skills = skill_extractor.categorize_skills(skills)
        certifications = self._extract_certifications(sections.get("certifications", []), text)
        years_of_experience = self._estimate_years_of_experience(experience, text)

        return {
            "personal_info": personal_info,
            "summary": summary,
            "education": education,
            "experience": experience,
            "projects": projects,
            "skills": skills,
            "categorized_skills": categorized_skills,
            "certifications": certifications,
            "years_of_experience": years_of_experience,
            "raw_text_length": len(text)
        }

    def _segment_sections(self, text: str) -> Dict[str, List[str]]:
        sections: Dict[str, List[str]] = {"header": []}
        current_section = "header"

        for raw_line in text.split("\n"):
            line = raw_line.strip()
            if not line:
                continue

            matched_sec = None
            # Check inline "Section: content" or standalone header
            clean_check = re.sub(r'[:\-_|]+$', '', line).strip().lower()
            for sec_name, aliases in SECTION_HEADERS.items():
                if clean_check in aliases:
                    matched_sec = sec_name
                    break
                # Handle inline "Skills: SQL, Python, ..." or "Education: B.Tech..."
                for alias in aliases:
                    if line.lower().startswith(f"{alias}:"):
                        matched_sec = sec_name
                        remainder = line[len(alias) + 1:].strip()
                        if sec_name not in sections:
                            sections[sec_name] = []
                        if remainder:
                            sections[sec_name].append(remainder)
                        break
                if matched_sec:
                    break

            if matched_sec:
                current_section = matched_sec
                if current_section not in sections:
                    sections[current_section] = []
                continue

            if current_section not in sections:
                sections[current_section] = []
            sections[current_section].append(line)

        return sections

    def _extract_personal_info(self, text: str) -> Dict[str, str]:
        lines = [l.strip() for l in text.split("\n") if l.strip()]
        name = "Candidate"
        for line in lines[:5]:
            if "@" in line or "http" in line.lower() or "linkedin" in line.lower() or "github" in line.lower():
                continue
            if any(char.isdigit() for char in line) or len(line) > 50:
                continue
            if any(h in line.lower() for h in ["resume", "curriculum vitae", "summary", "skills", "experience", "education"]):
                continue
            name = line
            break

        email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', text)
        email = email_match.group(0) if email_match else ""

        phone_match = re.search(r'(?:\+?\d{1,3}[-.\s]?)?\(?\d{3,5}\)?[-.\s]?\d{3,5}[-.\s]?\d{4}', text)
        phone = phone_match.group(0).strip() if phone_match else ""

        linkedin_match = re.search(r'(?:https?://)?(?:www\.)?linkedin\.com/in/[\w-]+', text, re.IGNORECASE)
        linkedin = linkedin_match.group(0) if linkedin_match else ""

        github_match = re.search(r'(?:https?://)?(?:www\.)?github\.com/[\w-]+', text, re.IGNORECASE)
        github = github_match.group(0) if github_match else ""

        location = ""
        for line in lines[:10]:
            loc_match = re.search(r'\b(India|USA|United States|UK|Canada|Remote|Bangalore|Bengaluru|Mumbai|Delhi|NCR|Gurgaon|Noida|Hyderabad|Pune|Chennai|California|New York|Austin|Seattle)\b', line, re.IGNORECASE)
            if loc_match:
                location = loc_match.group(0)
                break

        return {
            "name": name,
            "email": email,
            "phone": phone,
            "location": location or "Not specified",
            "linkedin": linkedin,
            "github": github
        }

    def _extract_education(self, sec_lines: List[str], full_text: str) -> List[Dict[str, str]]:
        education = []
        degrees = ["Ph.D", "PhD", "M.Tech", "M.Sc", "M.S.", "Master", "MBA", "M.C.A", "B.Tech", "B.E.", "B.Sc", "B.S.", "Bachelor", "B.C.A", "B.Com", "Diploma"]
        source_lines = sec_lines if sec_lines else [l.strip() for l in full_text.split("\n") if l.strip()]

        for line in source_lines:
            matched_deg = next((d for d in degrees if re.search(r'\b' + re.escape(d), line, re.IGNORECASE)), None)
            if matched_deg:
                date_match = re.search(r'(20\d{2}\s*[-–]\s*(?:20\d{2}|Present)|20\d{2})', line, re.IGNORECASE)
                education.append({
                    "degree": line if len(line) < 90 else matched_deg,
                    "institution": self._extract_institution(line),
                    "dates": date_match.group(0) if date_match else "Completed",
                    "cgpa": self._extract_cgpa(line)
                })

        if not education and sec_lines:
            education.append({
                "degree": sec_lines[0],
                "institution": sec_lines[1] if len(sec_lines) > 1 else "Educational Institution",
                "dates": "Completed",
                "cgpa": self._extract_cgpa(" ".join(sec_lines))
            })
        return education

    def _extract_institution(self, line: str) -> str:
        from_match = re.search(r'(?:from|at|,|\|)\s*([A-Za-z0-9\s.&]+?(?:University|Institute|College|IIT|NIT|IIIT|IISc|School))', line, re.IGNORECASE)
        if from_match:
            return from_match.group(1).strip()
        return line

    def _extract_cgpa(self, line: str) -> str:
        cgpa_match = re.search(r'(\d+(?:\.\d+)?\s*(?:/|out of)\s*(?:10|4(?:\.0)?|100)|(?:\d+\.\d+)\s*(?:CGPA|GPA)|(?:CGPA|GPA)[:\s]*\d+(?:\.\d+)?)', line, re.IGNORECASE)
        if cgpa_match:
            return cgpa_match.group(0).strip()
        pct_match = re.search(r'\b(\d{2}(?:\.\d+)?%)\b', line)
        if pct_match:
            return pct_match.group(1)
        return "N/A"

    def _extract_experience(self, sec_lines: List[str], full_text: str) -> List[Dict[str, Any]]:
        experience = []
        exp_keywords = ["analyst", "engineer", "developer", "scientist", "intern", "architect", "lead", "associate", "manager", "consultant", "specialist"]
        edu_exclusions = ["b.tech", "b.e.", "b.sc", "m.tech", "bachelor", "master", "university", "cgpa", "certified", "certification"]

        lines = sec_lines if sec_lines else [l.strip() for l in full_text.split("\n") if l.strip()]
        current_exp = None

        for line in lines:
            line_l = line.lower()
            is_bullet = line.startswith(("-", "•", "*"))
            has_role_kw = any(re.search(r'\b' + kw + r'\b', line_l) for kw in exp_keywords)
            has_edu_noise = any(ek in line_l for ek in edu_exclusions)

            if not is_bullet and has_role_kw and not has_edu_noise and len(line) < 130:
                if current_exp:
                    experience.append(current_exp)

                duration_match = re.search(r'(\d+(?:\.\d+)?\+?\s*Years?|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*20\d{2}\s*[-–]\s*(?:Present|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*20\d{2}|20\d{2})|20\d{2}\s*[-–]\s*(?:Present|20\d{2}))', line, re.IGNORECASE)
                company_match = re.search(r'(?:\bat\b|\||@)\s*([A-Za-z0-9\s.&,-]+?)(?:\(|\||$)', line)
                role_part = re.split(r'(?:\bat\b|\||@|\()', line)[0].strip(" -–|,")

                current_exp = {
                    "role": role_part or line,
                    "company": company_match.group(1).strip(" -–|,") if company_match else "Organization",
                    "duration": duration_match.group(0).strip() if duration_match else "Experience listed",
                    "location": "Remote / On-site",
                    "highlights": []
                }
                # If the line also contains sentences after role/duration (e.g. "Data Analyst at Corp (2 Years). Built SQL...")
                sentences = re.split(r'\.\s+', line)
                if len(sentences) > 1:
                    for sent in sentences[1:]:
                        s_clean = sent.strip().rstrip(".")
                        if len(s_clean) > 12:
                            current_exp["highlights"].append(s_clean)
            elif current_exp and (is_bullet or len(line) > 20):
                bullet = line.lstrip("-•* ").strip()
                if bullet and bullet not in current_exp["highlights"]:
                    current_exp["highlights"].append(bullet)

        if current_exp:
            experience.append(current_exp)

        return experience

    def _extract_projects(self, sec_lines: List[str], full_text: str) -> List[Dict[str, Any]]:
        projects = []
        lines = sec_lines
        if not lines:
            # Scan lines after "Projects:" if section segmentation didn't capture it
            capture = False
            lines = []
            for raw_line in full_text.split("\n"):
                s = raw_line.strip()
                if s.lower().startswith("project"):
                    capture = True
                    rem = re.sub(r'^projects?:?\s*', '', s, flags=re.IGNORECASE).strip()
                    if rem:
                        lines.append(rem)
                    continue
                if capture and any(s.lower().startswith(h) for h in ["skill", "education", "certification"]):
                    break
                if capture and s:
                    lines.append(s)

        current_proj = None
        for line in lines:
            is_bullet = line.startswith(("-", "•", "*"))
            if not is_bullet and len(line) < 110 and not current_proj:
                parts = re.split(r'[:\-–]\s+', line, maxsplit=1)
                title = parts[0].strip()
                desc = parts[1].strip() if len(parts) > 1 else line
                current_proj = {
                    "title": title,
                    "technologies": skill_extractor.extract_skills_from_text(line),
                    "description": desc,
                    "highlights": []
                }
            elif not is_bullet and len(line) < 90 and current_proj and (":" in line or "–" in line or len(current_proj["highlights"]) > 0):
                projects.append(current_proj)
                parts = re.split(r'[:\-–]\s+', line, maxsplit=1)
                current_proj = {
                    "title": parts[0].strip(),
                    "technologies": skill_extractor.extract_skills_from_text(line),
                    "description": parts[1].strip() if len(parts) > 1 else line,
                    "highlights": []
                }
            elif current_proj:
                clean_b = line.lstrip("-•* ").strip()
                if clean_b:
                    current_proj["highlights"].append(clean_b)
                    if current_proj["description"] == current_proj["title"]:
                        current_proj["description"] = clean_b
                    merged_tech = set(current_proj["technologies"]) | set(skill_extractor.extract_skills_from_text(clean_b))
                    current_proj["technologies"] = sorted(list(merged_tech))

        if current_proj:
            projects.append(current_proj)

        return projects[:6]

    def _extract_certifications(self, sec_lines: List[str], full_text: str) -> List[str]:
        if sec_lines:
            return [l.lstrip("-•* ").strip() for l in sec_lines if len(l.strip()) > 3][:8]

        certs = []
        cert_kw = ["certified", "certification", "certificate", "google data analytics", "microsoft certified", "pl-300", "tableau desktop specialist", "aws certified", "coursera", "udemy", "specialization"]
        for line in full_text.split("\n"):
            line_s = line.strip()
            if any(c in line_s.lower() for c in cert_kw) and len(line_s) < 120:
                clean = line_s.lstrip("-•* ").strip()
                if clean not in certs:
                    certs.append(clean)
        return certs[:8]

    def _estimate_years_of_experience(self, experience: List[Dict[str, Any]], full_text: str) -> float:
        explicit_matches = re.findall(r'(\d+(?:\.\d+)?)\+?\s*years?(?:\s+of\s+experience)?', full_text, re.IGNORECASE)
        if explicit_matches:
            try:
                vals = [float(v) for v in explicit_matches if float(v) <= 30.0]
                if vals:
                    return max(vals)
            except ValueError:
                pass

        total = 0.0
        for exp in experience:
            dur = exp.get("duration", "")
            yr_nums = re.findall(r'(20\d{2})', dur)
            if len(yr_nums) >= 2:
                total += max(0.5, int(yr_nums[1]) - int(yr_nums[0]))
            elif "present" in dur.lower() and len(yr_nums) == 1:
                total += max(1.0, 2026 - int(yr_nums[0]))
            else:
                total += 1.0
        return round(total, 1) if experience else 0.0


resume_parser = ResumeParserService()
