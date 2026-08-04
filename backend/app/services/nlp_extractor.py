import re
from typing import List, Dict, Any

STOP_WORDS = set([
    "i", "me", "my", "myself", "we", "our", "ours", "you", "your", "yours", "he", "him", "his",
    "she", "her", "it", "its", "they", "them", "their", "what", "which", "who", "whom", "this",
    "that", "these", "those", "am", "is", "are", "was", "were", "be", "been", "being", "have",
    "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "and", "but", "if",
    "or", "because", "as", "until", "while", "of", "at", "by", "for", "with", "about", "against",
    "between", "into", "through", "during", "before", "after", "above", "below", "to", "from",
    "up", "down", "in", "out", "on", "off", "over", "under", "again", "further", "then", "once",
    "here", "there", "when", "where", "why", "how", "all", "any", "both", "each", "few", "more",
    "most", "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so", "than",
    "too", "very", "s", "t", "can", "will", "just", "don", "should", "now", "today", "felt"
])

class NLPExtractor:
    @staticmethod
    def extract_keywords(text: str, top_n: int = 6) -> List[str]:
        words = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())
        filtered = [w for w in words if w not in STOP_WORDS]
        freq = {}
        for w in filtered:
            freq[w] = freq.get(w, 0) + 1
        sorted_words = sorted(freq.items(), key=lambda x: x[1], reverse=True)
        return [item[0].capitalize() for item in sorted_words[:top_n]]

    @staticmethod
    def generate_summary(text: str) -> str:
        sentences = [s.strip() for s in re.split(r'[.!?]+', text) if s.strip()]
        if not sentences:
            return "No content provided for summary."
        if len(sentences) <= 2:
            return text.strip()
        # Return first sentence and last sentence as key abstract
        return f"{sentences[0]}. {sentences[-1]}."

    @staticmethod
    def detect_habits_and_patterns(text: str) -> Dict[str, List[str]]:
        text_lower = text.lower()
        positive_habits = []
        negative_patterns = []

        # Positive habit triggers
        if any(k in text_lower for k in ["walk", "exercise", "run", "gym", "workout"]):
            positive_habits.append("Physical Activity & Movement")
        if any(k in text_lower for k in ["meditat", "breathed", "mindful", "yoga"]):
            positive_habits.append("Mindfulness & Meditation Practice")
        if any(k in text_lower for k in ["water", "hydrat", "fruit", "healthy"]):
            positive_habits.append("Healthy Hydration & Nutrition")
        if any(k in text_lower for k in ["slept well", "good sleep", "early bed"]):
            positive_habits.append("Restorative Sleep Hygiene")
        if any(k in text_lower for k in ["friend", "family", "talked with", "shared"]):
            positive_habits.append("Social Connection & Support")

        if not positive_habits:
            positive_habits.append("Self-Reflection & Journaling")

        # Negative pattern triggers
        if any(k in text_lower for k in ["late night", "couldn't sleep", "insomnia", "tired"]):
            negative_patterns.append("Disrupted Sleep Cycle")
        if any(k in text_lower for k in ["overthink", "rumination", "worrying", "scared"]):
            negative_patterns.append("Cognitive Overthinking")
        if any(k in text_lower for k in ["screen", "scrolling", "phone", "social media"]):
            negative_patterns.append("Excessive Digital Exposure")
        if any(k in text_lower for k in ["skipped meal", "junk", "coffee", "caffeine"]):
            negative_patterns.append("Irregular Nutrition / High Caffeine")
        if any(k in text_lower for k in ["no break", "continuous work", "overtime"]):
            negative_patterns.append("Work Overexertion")

        if not negative_patterns:
            negative_patterns.append("Minor Daily Stress Factors")

        return {
            "positive_habits": positive_habits,
            "negative_patterns": negative_patterns
        }

nlp_extractor = NLPExtractor()
