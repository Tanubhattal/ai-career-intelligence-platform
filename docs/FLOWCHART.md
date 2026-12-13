# AI Career Intelligence Platform – End-to-End Flowchart

```mermaid
flowchart TD
    Start([Candidate / Recruiter Visits Platform]) --> UploadOrDemo[Upload PDF/TXT Resume, Paste Text, or Select Profile]
    UploadOrDemo --> Sanitize[Responsible AI Demographic Scrubbing]
    Sanitize --> Parse[Section Segmentation & Canonical Skill Extraction]
    Parse --> IndexResume[Index Resume Chunks into Vector Store]

    IndexResume --> JobInput[Paste Job Description or Select Benchmark Role]
    JobInput --> ParseJob[Extract Required vs Preferred Skills & Responsibilities]
    ParseJob --> IndexJob[Index Job Chunks into Vector Store]

    IndexJob --> HybridEngine[6-Factor Deterministic Hybrid Matching Engine]
    HybridEngine --> Explain[Generate XAI Breakdown & ATS Score]
    Explain --> SkillGap[Categorize Missing Skills: Critical / High / Medium / Low]
    SkillGap --> LLMImprove[Generate Action-Verb Before/After Resume Rewrites]
    SkillGap --> RAGChat[RAG Career Assistant with Source Citations]
```
