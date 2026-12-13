# AI Career Intelligence Platform – Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ RESUMES : uploads
    USERS ||--o{ MATCH_ANALYSES : runs
    USERS ||--o{ CHAT_SESSIONS : starts
    RESUMES ||--o{ MATCH_ANALYSES : evaluated_in
    JOB_DESCRIPTIONS ||--o{ MATCH_ANALYSES : target_of
    RAG_DOCUMENTS ||--o{ DOCUMENT_CHUNKS : splits_into
    CHAT_SESSIONS ||--o{ CHAT_MESSAGES : contains

    USERS {
        int id PK
        string email
        string hashed_password
        string full_name
        string role
        boolean is_active
    }

    RESUMES {
        int id PK
        int user_id FK
        string filename
        text raw_text
        json structured_data
        json parsed_skills
    }

    JOB_DESCRIPTIONS {
        int id PK
        string title
        string company
        text description_text
        json required_skills
        json preferred_skills
        float experience_years
        json structured_data
    }

    MATCH_ANALYSES {
        int id PK
        int user_id FK
        int resume_id FK
        int job_id FK
        float overall_score
        float skill_score
        float semantic_score
        float experience_score
        float education_score
        float keyword_score
        float project_score
        float ats_score
        json matching_skills
        json missing_skills
        json explanation_json
    }

    CHAT_SESSIONS {
        int id PK
        int user_id FK
        string title
    }

    CHAT_MESSAGES {
        int id PK
        int session_id FK
        string role
        text content
        json citations
        float retrieval_score
    }
```
