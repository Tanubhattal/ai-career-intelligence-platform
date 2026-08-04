# MindSeren AI – System Architecture

## Architectural Blueprint

```mermaid
graph TD
    Client[Next.js 14 React Frontend / Tailwind Glassmorphic UI]
    
    subgraph "API Gateway (FastAPI)"
        AuthRouter[Auth & Security Router]
        MoodRouter[AI Mood Detection Router]
        JournalRouter[AI Journal & NLP Router]
        TherapistRouter[Sereni AI Therapist Router]
        RecEngineRouter[Personalized Wellness Engine Router]
        GamifyRouter[Gamification & XP Router]
        AdminRouter[Admin Portal Router]
    end

    subgraph "AI & ML Subsystem"
        EmotionAnalyzer[NLP Emotion & Stress Classifier]
        NLPExtractor[Keyword & Habit Pattern Engine]
        RecEngine[Dynamic Recommendation Matrix]
        TherapistLLM[Empathetic LLM with Crisis Protocols]
    end

    subgraph "Data Storage"
        DB[(PostgreSQL / SQLite Database)]
        AudioStorage[(Cloudinary / Local Audio Synthesizer)]
    end

    Client -->|HTTP REST / WebSockets / JWT| API Router Hub
    API Router Hub --> AuthRouter
    API Router Hub --> MoodRouter
    API Router Hub --> JournalRouter
    API Router Hub --> TherapistRouter
    API Router Hub --> RecEngineRouter
    API Router Hub --> GamifyRouter
    API Router Hub --> AdminRouter

    MoodRouter --> EmotionAnalyzer
    JournalRouter --> NLPExtractor
    RecEngineRouter --> RecEngine
    TherapistRouter --> TherapistLLM

    AuthRouter --> DB
    MoodRouter --> DB
    JournalRouter --> DB
    TherapistRouter --> DB
    RecEngineRouter --> DB
    GamifyRouter --> DB
    AdminRouter --> DB

    Client -->|Web Audio API Ambient Synthesis| AudioStorage
```

## Security & Data Protection
- **Authentication**: JWT token with HS256 encryption.
- **Safety Protocol**: Crisis keyword interceptor with immediate helpline referral.
- **Strict Guardrails**: Non-medical diagnosis disclosure notice automatically appended.
