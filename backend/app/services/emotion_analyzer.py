import re
import math
from typing import Dict, Any

EMOTION_LEXICON = {
    "joy": ["happy", "grateful", "joy", "excited", "inspired", "peaceful", "cheerful", "optimistic", "accomplished", "content", "love", "smile"],
    "calm": ["relaxed", "calm", "serene", "tranquil", "steady", "balanced", "mindful", "rested", "focused", "quiet"],
    "anxiety": ["anxious", "worried", "nervous", "panic", "scared", "fear", "overwhelmed", "tense", "restless", "uneasy", "dread"],
    "sadness": ["sad", "depressed", "lonely", "hopeless", "crying", "empty", "heartbroken", "gloomy", "miserable", "hurt"],
    "anger": ["angry", "frustrated", "irritated", "annoyed", "furious", "outraged", "resentful", "bitter"],
    "burnout": ["exhausted", "tired", "drained", "burnout", "overworked", "fatigue", "can't cope", "giving up", "spent"]
}

POSITIVE_WORDS = set(["good", "great", "awesome", "happy", "loved", "peace", "calm", "bright", "progress", "growth", "enjoy", "wonderful", "grateful"])
NEGATIVE_WORDS = set(["bad", "terrible", "worst", "sad", "hate", "exhausted", "overwhelmed", "hopeless", "hard", "pain", "dark", "fear", "anxious"])

class EmotionAnalyzer:
    """
    NLP & ML Emotion Classifier, Stress Scorer, Burnout Detector, and Wellness Calculator.
    Uses lexicon-assisted heuristic scoring and statistical normalization.
    """
    
    @staticmethod
    def analyze_text(text: str) -> Dict[str, Any]:
        text_lower = text.lower()
        words = re.findall(r'\b\w+\b', text_lower)
        total_words = max(len(words), 1)
        
        # 1. Emotion Breakdown
        emotion_counts = {em: 0 for em in EMOTION_LEXICON}
        for emotion, keywords in EMOTION_LEXICON.items():
            for kw in keywords:
                matches = len(re.findall(r'\b' + re.escape(kw) + r'\b', text_lower))
                emotion_counts[emotion] += matches
                
        # Determine dominant emotion
        dominant_emotion = "Calm"
        max_count = -1
        for em, count in emotion_counts.items():
            if count > max_count and count > 0:
                max_count = count
                dominant_emotion = em.capitalize()
                
        if max_count <= 0:
            dominant_emotion = "Neutral"
            
        # 2. Sentiment Score (-1.0 to +1.0)
        pos_hits = sum(1 for w in words if w in POSITIVE_WORDS)
        neg_hits = sum(1 for w in words if w in NEGATIVE_WORDS)
        sentiment_score = round((pos_hits - neg_hits) / (pos_hits + neg_hits + 2.0), 2)
        
        # 3. Stress Score (0 to 100)
        anxiety_burnout_hits = emotion_counts["anxiety"] + emotion_counts["burnout"] + emotion_counts["anger"]
        stress_raw = (neg_hits * 12.0) + (anxiety_burnout_hits * 18.0)
        stress_score = min(100.0, max(10.0, round(30.0 + stress_raw - (pos_hits * 5.0), 1)))
        
        # 4. Burnout Risk Prediction
        if stress_score > 78 or emotion_counts["burnout"] >= 2:
            burnout_risk = "High"
        elif stress_score > 55 or emotion_counts["burnout"] == 1:
            burnout_risk = "Moderate"
        else:
            burnout_risk = "Low"
            
        # 5. Non-medical Depression Risk Index (0 - 100)
        sad_hopeless_hits = emotion_counts["sadness"] + (1 if "hopeless" in text_lower else 0)
        depression_risk_index = min(100.0, max(5.0, round((sad_hopeless_hits * 25.0) + (neg_hits * 8.0) - (pos_hits * 10.0) + 15.0, 1)))
        
        # 6. Anxiety Level
        anx_hits = emotion_counts["anxiety"]
        if anx_hits >= 3 or stress_score >= 75:
            anxiety_level = "Elevated"
        elif anx_hits >= 1 or stress_score >= 50:
            anxiety_level = "Moderate"
        else:
            anxiety_level = "Low"
            
        # 7. Overall Mental Wellness Score (0 to 100)
        mental_wellness_score = min(100.0, max(10.0, round(100.0 - (stress_score * 0.45) - (depression_risk_index * 0.35) + (sentiment_score * 20.0), 1)))
        
        # 8. Confidence Score
        confidence_score = min(0.98, round(0.70 + (total_words / 200.0), 2))
        
        return {
            "sentiment_score": sentiment_score,
            "dominant_emotion": dominant_emotion,
            "emotions_breakdown": emotion_counts,
            "stress_score": stress_score,
            "mental_wellness_score": mental_wellness_score,
            "burnout_risk": burnout_risk,
            "depression_risk_index": depression_risk_index,
            "anxiety_level": anxiety_level,
            "confidence_score": confidence_score
        }

emotion_analyzer = EmotionAnalyzer()
