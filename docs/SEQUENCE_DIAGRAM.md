# MindSeren AI – Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Frontend as Next.js React UI
    participant Gateway as FastAPI Router Gateway
    participant AI as Emotion & Recommendation Engine
    participant DB as PostgreSQL Database

    User->>Frontend: Submit Journal Entry or Voice Note
    Frontend->>Gateway: POST /api/v1/journal/create (JWT, Content)
    Gateway->>AI: analyze_text(content)
    AI-->>Gateway: Sentiment Score, Dominant Emotion, Stress Score, Habits
    Gateway->>AI: generate_personalized_plan(user, stress_score)
    AI-->>Gateway: Dynamic Wellness Recommendations
    Gateway->>DB: Save Journal Entry & Updated Recommendations
    Gateway->>DB: Increment User XP & Mindfulness Streak
    DB-->>Gateway: Confirmed Saved Record
    Gateway-->>Frontend: 200 OK (Journal Object + Extracted Insights)
    Frontend-->>User: Render Glassmorphic Summary with Emotion Highlights & Badges
```
