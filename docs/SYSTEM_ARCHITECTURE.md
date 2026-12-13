# AI Career Intelligence Platform – System Architecture

```mermaid
graph TD
    Client[Next.js 14 React Dashboard & Recharts UI]

    subgraph "API Gateway (FastAPI + Pydantic v2)"
        AuthRouter[Auth & JWT Router]
        ResumeRouter[Resume Parser & PDF Router]
        JobRouter[Job Description Analyzer Router]
        MatchRouter[6-Factor Hybrid Match & Recommendations]
        SkillsRouter[Skill Taxonomy & Gap Roadmap]
        ImproveRouter[LLM Resume Optimization Router]
        ChatRouter[RAG Career Assistant Router]
        EvalRouter[ML & RAG Evaluation Telemetry]
    end

    subgraph "AI, ML & Data Analytics Engine"
        Parser[PyMuPDF / pdfplumber Section Extractor]
        SkillEngine[75+ Canonical Skill Normalizer]
        Embedder[Sentence-Transformers: all-MiniLM-L6-v2]
        Matcher[Deterministic 6-Factor Hybrid Scorer]
        MLModel[scikit-learn RandomForestClassifier]
        LLM[LLM Provider: Gemini / OpenAI / Local Grounded Synthesizer]
        RAG[Vector Store + Cited Context Retriever]
        Guardrails[Responsible AI Bias Scrubbing & Prompt Guard]
    end

    subgraph "Storage"
        DB[(PostgreSQL + pgvector / SQLite)]
        Artifacts[ML Artifacts: ml/models/career_match_model.joblib]
    end

    Client <-->|REST / JSON / JWT| AuthRouter
    Client <--> ResumeRouter
    Client <--> JobRouter
    Client <--> MatchRouter
    Client <--> SkillsRouter
    Client <--> ImproveRouter
    Client <--> ChatRouter
    Client <--> EvalRouter

    ResumeRouter --> Guardrails --> Parser --> SkillEngine
    JobRouter --> SkillEngine
    MatchRouter --> Matcher --> Embedder
    MatchRouter --> MLModel --> Artifacts
    ImproveRouter --> LLM
    ChatRouter --> Guardrails --> RAG --> LLM
    ResumeRouter --> DB
    JobRouter --> DB
    MatchRouter --> DB
    ChatRouter --> DB
```
