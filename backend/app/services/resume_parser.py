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

try:
    import docx  # python-docx
except ImportError:
    docx = None


SECTION_HEADERS = {
    "summary": ["summary", "professional summary", "profile", "objective", "career objective", "about me", "executive summary"],
    "experience": ["experience", "work experience", "professional experience", "employment", "work history", "internships", "internship experience", "relevant experience"],
    "education": ["education", "academic background", "academics", "qualifications", "academic qualifications"],
    "projects": ["projects", "key projects", "academic projects", "personal projects", "technical projects", "relevant projects"],
    "skills": ["skills", "technical skills", "core competencies", "technologies", "tools & technologies", "skills & tools", "core skills", "tools"],
    "certifications": ["certifications", "licenses", "certificates", "awards & certifications", "achievements", "honors", "licenses & certifications"],
}

BULLET_PREFIX_RE = re.compile(r'^(?:[-•*●▪▫○◦➢➤✓✔–—]|\d+\.)\s+')


class ResumeParserService:
    def extract_text_from_pdf(self, file_bytes: bytes, filename: str = "") -> str:
        lower_name = filename.lower()

        if lower_name.endswith(".txt"):
            return file_bytes.decode("utf-8", errors="ignore").strip()

        if lower_name.endswith(".docx") and docx is not None:
            try:
                document = docx.Document(io.BytesIO(file_bytes))
                parts = [p.text for p in document.paragraphs if p.text.strip()]
                for table in document.tables:
                    for row in table.rows:
                        row_txt = " | ".join(cell.text.strip() for cell in row.cells if cell.text.strip())
                        if row_txt:
                            parts.append(row_txt)
                if parts:
                    return "\n".join(parts).strip()
            except Exception:
                pass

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
                "raw_text_length": 0,
                "raw_text_preview": ""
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
            "raw_text_length": len(text),
            "raw_text_preview": text[:4000]
        }

    def _is_bullet(self, line: str) -> bool:
        return bool(BULLET_PREFIX_RE.match(line))

    def _strip_bullet(self, line: str) -> str:
        return BULLET_PREFIX_RE.sub("", line).strip()

    def _segment_sections(self, text: str) -> Dict[str, List[str]]:
        sections: Dict[str, List[str]] = {"header": []}
        current_section = "header"

        for raw_line in text.split("\n"):
            line = raw_line.strip()
            if not line:
                continue

            matched_sec = None
            if not self._is_bullet(line):
                clean_check = re.sub(r'[:\-_|•]+$', '', line).strip().lower()
                # Check exact header match
                for sec_name, aliases in SECTION_HEADERS.items():
                    if clean_check in aliases:
                        matched_sec = sec_name
                        break
                    # Check inline "Skills: SQL, Python..." or "Education: B.Tech..."
                    for alias in aliases:
                        if line.lower().startswith(f"{alias}:"):
                            matched_sec = sec_name
                            remainder = line[len(alias) + 1:].strip()
                            sections.setdefault(sec_name, [])
                            if remainder:
                                sections[sec_name].append(remainder)
                            break
                    if matched_sec:
                        break

                # Also check short uppercase/title standalone headers like "WORK EXPERIENCE" or "TECHNICAL SKILLS & TOOLS"
                if not matched_sec and len(clean_check.split()) <= 5 and len(clean_check) <= 40:
                    for sec_name, aliases in SECTION_HEADERS.items():
                        if any(clean_check == a or clean_check.startswith(a + " ") or clean_check.endswith(" " + a) for a in aliases):
                            matched_sec = sec_name
                            break

            if matched_sec:
                current_section = matched_sec
                sections.setdefault(current_section, [])
                continue

            sections.setdefault(current_section, [])
            sections[current_section].append(line)

        return sections

    def _extract_personal_info(self, text: str) -> Dict[str, str]:
        lines = [l.strip() for l in text.split("\n") if l.strip()]
        name = "Candidate"
        for line in lines[:6]:
            if "@" in line or "http" in line.lower() or "linkedin" in line.lower() or "github" in line.lower():
                continue
            if any(char.isdigit() for char in line) or len(line) > 55:
                continue
            if any(h in line.lower() for h in ["resume", "curriculum vitae", "summary", "skills", "experience", "education", "projects", "certifications"]):
                continue
            # Handle "Name | Title"
            candidate = line.split("|")[0].split("•")[0].strip()
            if 2 <= len(candidate.split()) <= 4:
                name = candidate
                break
            elif len(candidate) > 1:
                name = candidate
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
        for line in lines[:12]:
            loc_match = re.search(r'\b(India|USA|United States|UK|Canada|Remote|Bangalore|Bengaluru|Mumbai|Delhi|NCR|Gurgaon|Gurugram|Noida|Hyderabad|Pune|Chennai|Kolkata|Chandigarh|California|New York|Austin|Seattle|London)\b', line, re.IGNORECASE)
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
        degrees = ["Ph.D", "PhD", "M.Tech", "M.Sc", "M.S.", "Master", "MBA", "M.C.A", "MCA", "B.Tech", "B.E.", "B.Sc", "B.S.", "Bachelor", "B.C.A", "BCA", "B.Com", "Diploma", "High School", "12th", "10th"]
        source_lines = sec_lines if sec_lines else [l.strip() for l in full_text.split("\n") if l.strip()]

        for idx, line in enumerate(source_lines):
            matched_deg = next((d for d in degrees if re.search(r'\b' + re.escape(d) + r'\b', line, re.IGNORECASE)), None)
            if matched_deg:
                date_match = re.search(r'(20\d{2}\s*[-–]\s*(?:20\d{2}|Present)|20\d{2})', line, re.IGNORECASE)
                # Look at next line if institution/cgpa is split across two lines in PDF
                combined = line
                if idx + 1 < len(source_lines) and not any(re.search(r'\b' + re.escape(d) + r'\b', source_lines[idx + 1], re.IGNORECASE) for d in degrees):
                    combined = f"{line} {source_lines[idx + 1]}"
                education.append({
                    "degree": line if len(line) < 100 else matched_deg,
                    "institution": self._extract_institution(combined),
                    "dates": date_match.group(0) if date_match else "Completed",
                    "cgpa": self._extract_cgpa(combined)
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
        from_match = re.search(r'(?:from|at|,|\|)\s*([A-Za-z0-9\s.&-]+?(?:University|Institute|College|IIT|NIT|IIIT|IISc|School))', line, re.IGNORECASE)
        if from_match:
            return from_match.group(1).strip()
        return line[:100]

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
        exp_keywords = [
            "analyst", "engineer", "developer", "scientist", "intern", "trainee",
            "architect", "lead", "associate", "manager", "consultant", "specialist",
            "assistant", "coordinator", "executive", "fellow", "freelance"
        ]
        edu_exclusions = ["b.tech", "b.e.", "b.sc", "m.tech", "bachelor", "master", "university", "cgpa", "certified", "certification"]

        lines = sec_lines if sec_lines else [l.strip() for l in full_text.split("\n") if l.strip()]
        current_exp = None

        for line in lines:
            line_l = line.lower()
            is_bullet = self._is_bullet(line)
            has_role_kw = any(re.search(r'\b' + kw + r'\b', line_l) for kw in exp_keywords)
            has_edu_noise = any(ek in line_l for ek in edu_exclusions)

            if not is_bullet and has_role_kw and not has_edu_noise and len(line) < 130:
                if current_exp:
                    experience.append(current_exp)

                duration_match = re.search(
                    r'(\d+(?:\.\d+)?\+?\s*(?:Years?|Months?)|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*20\d{2}\s*[-–—]\s*(?:Present|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*20\d{2}|20\d{2})|20\d{2}\s*[-–—]\s*(?:Present|20\d{2}))',
                    line,
                    re.IGNORECASE
                )
                company_match = re.search(r'(?:\bat\b|\||@|—)\s*([A-Za-z0-9\s.&,-]+?)(?:\(|\||$)', line)
                role_part = re.split(r'(?:\bat\b|\||@|\(|—)', line)[0].strip(" -–|,")

                current_exp = {
                    "role": role_part or line,
                    "company": company_match.group(1).strip(" -–|,") if company_match else "Organization",
                    "duration": duration_match.group(0).strip() if duration_match else "Experience listed",
                    "location": "Remote / On-site",
                    "highlights": []
                }
                sentences = re.split(r'\.\s+', line)
                if len(sentences) > 1:
                    for sent in sentences[1:]:
                        s_clean = sent.strip().rstrip(".")
                        if len(s_clean) > 12:
                            current_exp["highlights"].append(s_clean)
            elif current_exp and (is_bullet or len(line) > 18):
                bullet = self._strip_bullet(line)
                if bullet and bullet not in current_exp["highlights"]:
                    current_exp["highlights"].append(bullet)
            elif sec_lines and not current_exp and not is_bullet and len(line) < 90:
                # In explicit Experience section, treat company/date line as fallback role header
                current_exp = {
                    "role": line,
                    "company": "Organization",
                    "duration": "Experience listed",
                    "location": "Remote / On-site",
                    "highlights": []
                }

        if current_exp:
            experience.append(current_exp)

        return experience

    def _extract_projects(self, sec_lines: List[str], full_text: str) -> List[Dict[str, Any]]:
        projects = []
        lines = sec_lines
        if not lines:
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
            is_bullet = self._is_bullet(line)
            looks_like_title = (
                not is_bullet
                and len(line) < 120
                and (":" in line or "|" in line or "–" in line or "—" in line or not current_proj or len(line.split()) <= 10)
            )
            if looks_like_title:
                if current_proj:
                    projects.append(current_proj)
                parts = re.split(r'(?::|\||–|—)\s*', line, maxsplit=1)
                title = parts[0].strip()
                desc = parts[1].strip() if len(parts) > 1 else line
                current_proj = {
                    "title": title,
                    "technologies": skill_extractor.extract_skills_from_text(line),
                    "description": desc,
                    "highlights": []
                }
            elif current_proj:
                clean_b = self._strip_bullet(line)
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
            return [self._strip_bullet(l) for l in sec_lines if len(l.strip()) > 3][:8]

        certs = []
        cert_kw = ["certified", "certification", "certificate", "google data analytics", "microsoft certified", "pl-300", "tableau desktop specialist", "aws certified", "coursera", "udemy", "specialization"]
        for line in full_text.split("\n"):
            line_s = line.strip()
            if any(c in line_s.lower() for c in cert_kw) and len(line_s) < 120:
                clean = self._strip_bullet(line_s)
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
            elif "month" in dur.lower():
                m = re.search(r'(\d+)\s*month', dur, re.IGNORECASE)
                total += round(int(m.group(1)) / 12.0, 1) if m else 0.5
            else:
                total += 1.0
        return round(total, 1) if experience else 0.0


resume_parser = ResumeParserService()
