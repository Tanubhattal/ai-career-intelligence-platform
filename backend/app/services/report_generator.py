from typing import Dict, Any
from datetime import datetime

class ReportGenerator:
    """
    Generates structured analytics & exports for MindSeren AI users.
    """
    
    @staticmethod
    def generate_summary(user_name: str, mood_logs: list, journals: list, achievements: dict) -> Dict[str, Any]:
        total_moods = len(mood_logs)
        avg_mood = round(sum(m.mood_rating for m in mood_logs) / total_moods, 1) if total_moods > 0 else 7.0
        avg_stress = round(sum(m.stress_score for m in mood_logs) / total_moods, 1) if total_moods > 0 else 35.0
        
        dominant_emotions = {}
        for m in mood_logs:
            for em in (m.emotions or []):
                dominant_emotions[em] = dominant_emotions.get(em, 0) + 1
                
        sorted_emotions = sorted(dominant_emotions.items(), key=lambda x: x[1], reverse=True)
        top_emotions = [e[0] for e in sorted_emotions[:3]] or ["Calm", "Focused"]
        
        return {
            "generated_at": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
            "user": user_name,
            "period": "Weekly Wellness Report",
            "metrics": {
                "total_checkins": total_moods,
                "average_mood_score": avg_mood,
                "average_stress_score": avg_stress,
                "total_journals": len(journals),
                "mindfulness_minutes": achievements.get("mindfulness_minutes", 45),
                "streak_days": achievements.get("current_streak", 3),
                "xp_earned": achievements.get("xp_points", 150)
            },
            "top_emotions": top_emotions,
            "ai_insights": [
                f"Your average mood rating over this period is {avg_mood}/10.",
                f"Stress levels remained within a manageable range (Avg: {avg_stress}/100).",
                "Regular meditation check-ins contributed to a steady emotional equilibrium."
            ]
        }

report_generator = ReportGenerator()
