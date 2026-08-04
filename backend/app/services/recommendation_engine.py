from typing import Dict, Any, List
from app.models.user import User

class RecommendationEngine:
    """
    Dynamic Personalized Wellness Engine that evaluates user profile & real-time stress/mood metrics
    to output customized wellness plans.
    """
    
    @staticmethod
    def generate_personalized_plan(user: User, current_stress: float = 50.0, current_mood: int = 6) -> Dict[str, Any]:
        sleep = user.sleep_hours or 7.0
        stress = max(current_stress, float(user.stress_level or 5) * 10.0)
        goals = user.mental_health_goals or ["Reduce Stress", "Improve Sleep"]
        meditation_pref = user.preferred_meditation_time or "Morning"
        
        # 1. Meditation Plan
        if stress >= 70:
            med_plan = {
                "title": "Deep Stress Relief & Tension Release",
                "duration": "15 mins",
                "category": "Stress Relief",
                "recommended_time": meditation_pref,
                "description": "Guided body scan and progressive muscle relaxation to rapidly soothe nervous system hyperarousal."
            }
        elif sleep < 6.5 or "Improve Sleep" in goals:
            med_plan = {
                "title": "Restorative Delta Wave Sleep Meditation",
                "duration": "15 mins",
                "category": "Sleep Meditation",
                "recommended_time": "Night",
                "description": "Slow breathing sync with binaural delta frequencies for deep REM transition."
            }
        else:
            med_plan = {
                "title": "Daily Mindfulness & Morning Clarity",
                "duration": "10 mins",
                "category": "Focus Meditation",
                "recommended_time": "Morning",
                "description": "Grounding mindfulness exercise designed to cultivate presence, focus, and emotional equilibrium."
            }
            
        # 2. Breathing Exercise
        if stress >= 65:
            breathing = {
                "name": "4-7-8 Parasympathetic Reset",
                "pattern": "Inhale 4s ➔ Hold 7s ➔ Exhale 8s",
                "cycles": 4,
                "target": "Vagus Nerve Activation",
                "instructions": "Inhale quietly through your nose for 4s, hold breath for 7s, exhale completely through mouth with a gentle whoosh for 8s."
            }
        else:
            breathing = {
                "name": "Box Breathing (4x4)",
                "pattern": "Inhale 4s ➔ Hold 4s ➔ Exhale 4s ➔ Hold 4s",
                "cycles": 5,
                "target": "Cognitive Focus & Balance",
                "instructions": "Inhale 4s, hold 4s, exhale 4s, hold 4s. Repeat 5 times for immediate grounding."
            }
            
        # 3. Music & Ambient Recommendations
        music = [
            {"title": "Ocean Waves & 432Hz Calm", "category": "Ocean Sounds", "vibe": "Deep Healing"},
            {"title": "Forest Rain & Gentle Pines", "category": "Rain Sounds", "vibe": "Stress Reduction"},
            {"title": "Cosmic Binaural Theta Beats", "category": "Soundscapes", "vibe": "Meditative State"}
        ]
        
        # 4. Daily Routine
        daily_routine = [
            {"time": "07:30 AM", "activity": f"Morning {med_plan['duration']} Meditation & Hydration", "icon": "🌅"},
            {"time": "01:00 PM", "activity": "Post-Lunch 5-min Box Breathing & 10-min Mindful Walk", "icon": "☀️"},
            {"time": "06:30 PM", "activity": "Work Disconnect & 15-min Digital Detox Transition", "icon": "🌆"},
            {"time": "10:00 PM", "activity": "Dim Lights, Journaling & Soothing Rain Soundscape", "icon": "🌙"}
        ]
        
        # 5. Focus Exercise
        focus_exercise = {
            "technique": "Pomodoro Flow & 528Hz Clarity Tone",
            "work_interval": "25 mins focus, 5 mins mindful break",
            "micro_break_prompt": "Step away from screen, roll shoulders 3 times, take 3 deep belly breaths."
        }
        
        # 6. Sleep Improvement Plan
        sleep_plan = {
            "bedtime_target": "10:30 PM",
            "recommended_sleep_hours": 8.0,
            "wind_down_ritual": "No screens 45 mins before bed, sip warm chamomile tea, play 15-min sleep meditation.",
            "sleep_environment_tip": "Keep room temperature around 18-20°C with total dark curtains."
        }
        
        # 7. Hydration Reminder
        hydration = {
            "daily_target_liters": 2.5,
            "reminder_interval": "Every 90 minutes",
            "smart_tip": "Drinking a glass of water when feeling fatigue instantly boosts cognitive alertness."
        }
        
        # 8. Digital Detox Plan
        detox = {
            "window": "09:00 PM to 07:00 AM",
            "action": "Enable Blue Light Filter & Night Mode on all screens.",
            "rule": "Keep phone out of reach from bed."
        }
        
        # 9. Mindfulness Activities
        mindfulness = [
            {"name": "5-4-3-2-1 Sensory Grounding", "desc": "Acknowledge 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste."},
            {"name": "Gratitude Anchor", "desc": "Note down 3 specific small moments today that brought you peace or a smile."}
        ]
        
        # 10. Yoga Recommendations
        yoga = [
            {"pose": "Child's Pose (Balasana)", "benefit": "Releases spinal tension and calms overactive thoughts", "duration": "3 mins"},
            {"pose": "Legs-Up-The-Wall (Viparita Karani)", "benefit": "Lowers heart rate and promotes venous return for restful sleep", "duration": "5 mins"}
        ]
        
        return {
            "meditation_plan": med_plan,
            "breathing_exercise": breathing,
            "music_recommendations": music,
            "daily_routine": daily_routine,
            "focus_exercise": focus_exercise,
            "sleep_improvement_plan": sleep_plan,
            "hydration_reminder": hydration,
            "digital_detox_plan": detox,
            "mindfulness_activities": mindfulness,
            "yoga_recommendations": yoga
        }

recommendation_engine = RecommendationEngine()
