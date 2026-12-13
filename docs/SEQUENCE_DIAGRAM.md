# AI Career Intelligence Platform – Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Candidate
    participant UI as Next.js Dashboard
    participant API as FastAPI Backend
    participant Parser as Resume & Skill Extractor
    participant Engine as 6-Factor Hybrid Matcher
    participant RAG as Vector Store + LLM
    participant DB as PostgreSQL / SQLite

    Candidate->>UI: Upload Resume (PDF/TXT)
    UI->>API: POST /api/v1/resumes/upload
    API->>Parser: Scrub demographics, extract sections & normalize skills
    Parser-->>API: Structured JSON (Data Analyst / ML skills, experience, projects)
    API->>DB: Persist Resume
    API->>RAG: Index Resume Chunks
    API-->>UI: 200 OK (Parsed Resume)

    Candidate->>UI: Run Match against Target Job
    UI->>API: POST /api/v1/match/analyze
    API->>Engine: Compute Skill, Semantic, Experience, Education, ATS, Project scores
    Engine-->>API: Deterministic Scores + XAI Strong/Weak Points
    API->>DB: Save MatchAnalysis
    API-->>UI: 200 OK (Full XAI Match Report)
```
