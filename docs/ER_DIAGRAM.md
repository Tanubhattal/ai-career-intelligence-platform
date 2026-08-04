# MindSeren AI – Entity Relationship (ER) Diagram

```mermaid
erDiagram
    USERS ||--o{ JOURNAL_ENTRIES : writes
    USERS ||--o{ MOOD_LOGS : tracks
    USERS ||--o{ RECOMMENDATIONS : receives
    USERS ||--o| ACHIEVEMENTS : earns
    USERS ||--o{ CHAT_HISTORY : interacts
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ REPORTS : generates
    USERS ||--o{ MEDITATION_HISTORY : listens

    USERS {
        int id PK
        string email
        string hashed_password
        string full_name
        int age
        string gender
        string occupation
        float sleep_hours
        int stress_level
        float working_hours
        string exercise_frequency
        string lifestyle
        json mental_health_goals
        string preferred_meditation_time
    }

    JOURNAL_ENTRIES {
        int id PK
        int user_id FK
        string title
        text content
        float sentiment_score
        string dominant_emotion
        json keywords
        text ai_summary
        float stress_score
        string burnout_risk
        float depression_risk_index
        string anxiety_level
        json positive_habits
        json negative_patterns
    }

    MOOD_LOGS {
        int id PK
        int user_id FK
        int mood_rating
        json emotions
        json triggers
        float sentiment_score
        float stress_score
        string burnout_risk
        float wellness_score
    }

    RECOMMENDATIONS {
        int id PK
        int user_id FK
        json meditation_plan
        json breathing_exercise
        json music_recommendations
        json daily_routine
        json focus_exercise
        json sleep_improvement_plan
        json hydration_reminder
        json digital_detox_plan
        json mindfulness_activities
        json yoga_recommendations
    }

    ACHIEVEMENTS {
        int id PK
        int user_id FK
        int xp_points
        int level
        int current_streak
        int mindfulness_minutes
        json unlocked_badges
        json active_challenges
    }

    CHAT_HISTORY {
        int id PK
        int user_id FK
        string sender
        text message
        string sentiment_detected
        string suggested_action
        string crisis_flag
    }

    MEDITATION_TRACKS {
        int id PK
        string title
        string category
        int duration_minutes
        string ambient_type
        string instructor
    }
```
