# MindSeren AI – Class Diagram

```mermaid
classDiagram
    class User {
        +int id
        +string email
        +string full_name
        +int age
        +float sleep_hours
        +int stress_level
        +update_profile()
    }

    class EmotionAnalyzer {
        +analyze_text(text: string) Dict
        +calculate_stress_score(text: string) float
        +predict_burnout_risk(score: float) string
    }

    class NLPExtractor {
        +extract_keywords(text: string) List
        +generate_summary(text: string) string
        +detect_habits_and_patterns(text: string) Dict
    }

    class RecommendationEngine {
        +generate_personalized_plan(user: User, stress: float) Dict
    }

    class TherapistLLM {
        +generate_response(message: string, history: List) Dict
        +check_crisis_keywords(message: string) bool
    }

    class JournalEntry {
        +int id
        +string content
        +float sentiment_score
        +string dominant_emotion
        +json keywords
    }

    class MoodLog {
        +int id
        +int mood_rating
        +json emotions
        +float stress_score
    }

    class UserAchievement {
        +int xp_points
        +int level
        +int current_streak
        +add_xp(amount: int)
    }

    User "1" -- "*" JournalEntry
    User "1" -- "*" MoodLog
    User "1" -- "1" UserAchievement
    JournalEntry ..> EmotionAnalyzer : uses
    JournalEntry ..> NLPExtractor : uses
    User ..> RecommendationEngine : receives
```
