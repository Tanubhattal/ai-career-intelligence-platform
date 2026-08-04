import re
from typing import Dict, Any, List

CRISIS_KEYWORDS = ["suicide", "kill myself", "want to die", "end my life", "self harm", "cutting myself", "no reason to live"]

EMPATHETIC_RESPONSES = [
    "I hear how much weight you're carrying right now, and I want you to know that your feelings are entirely valid.",
    "Thank you for sharing that with me. It takes courage to open up about how you're feeling.",
    "I'm here with you. Take a soft breath. Let's take things one step at a time together."
]

class TherapistLLM:
    """
    AI Therapist Chatbot ('Sereni AI') Engine.
    Provides empathetic conversational support, therapeutic suggestions (breathing, journaling),
    and enforces strict non-medical diagnosis guardrails & emergency crisis protocols.
    """
    
    @staticmethod
    def generate_response(user_message: str, history: List[Dict[str, str]] = None) -> Dict[str, Any]:
        msg_lower = user_message.lower()
        
        # 1. Safety Guardrail: Crisis Detection
        for crisis_kw in CRISIS_KEYWORDS:
            if crisis_kw in msg_lower:
                return {
                    "reply": (
                        "I am deeply concerned about what you're experiencing, and your safety is the most important thing. "
                        "Please know that you do not have to carry this alone. I am an AI mental wellness assistant and cannot replace immediate crisis help. "
                        "Please reach out to compassionate professionals right now:\n\n"
                        "🆘 **National Crisis & Suicide Lifeline**: Dial or Text 988 (Available 24/7, Free & Confidential)\n"
                        "📱 **Crisis Text Line**: Text HOME to 741741\n"
                        "🌐 **International Resources**: https://findahelpline.com/\n\n"
                        "Please connect with a loved one or emergency counselor immediately."
                    ),
                    "sentiment_detected": "Distressed",
                    "suggested_action": "crisis_helpline",
                    "crisis_flag": "crisis_referral"
                }
                
        # 2. Safety Guardrail: Medical Diagnosis Disclaimer
        if any(term in msg_lower for term in ["do i have depression", "diagnose me", "am i bipolar", "what disorder do i have", "schizophrenia"]):
            return {
                "reply": (
                    "While I am here to offer empathetic emotional support and mindfulness exercises, "
                    "I cannot provide medical diagnoses or psychological evaluations. "
                    "If you are concerned about clinical conditions like depression or anxiety disorders, "
                    "I strongly encourage consulting a licensed psychiatrist or healthcare professional who can give you personalized care."
                ),
                "sentiment_detected": "Seeking Diagnosis",
                "suggested_action": "professional_consultation",
                "crisis_flag": "normal"
            }
            
        # 3. Empathetic Action Triggers
        suggested_action = "none"
        action_suggestion_text = ""
        
        if any(k in msg_lower for k in ["anxious", "panic", "overwhelmed", "can't breathe", "heart racing"]):
            suggested_action = "breathing"
            action_suggestion_text = "\n\n💡 *Sereni Suggestion*: Would you like to do a quick 2-minute 4-7-8 Breathing Exercise with me right now to help slow your heart rate?"
        elif any(k in msg_lower for k in ["sad", "lonely", "down", "crying"]):
            suggested_action = "journal"
            action_suggestion_text = "\n\n💡 *Sereni Suggestion*: Writing out thoughts in your MindSeren Journal can help gently release stored emotions."
        elif any(k in msg_lower for k in ["exhausted", "tired", "burnout", "can't focus", "stress"]):
            suggested_action = "break"
            action_suggestion_text = "\n\n💡 *Sereni Suggestion*: You've been working hard. How about taking a 10-minute digital detox break with soothing rain sounds?"
        elif any(k in msg_lower for k in ["sleep", "insomnia", "nightmare", "awake"]):
            suggested_action = "meditation"
            action_suggestion_text = "\n\n💡 *Sereni Suggestion*: Our Guided Sleep Delta Meditation is available in the Meditation tab whenever you're ready to unwind."

        # 4. Synthesize Empathetic Reply
        if "stressed" in msg_lower or "overwhelmed" in msg_lower:
            core_reply = "When work or life piles up, it's natural for our nervous system to feel overwhelmed. Remember that you don't need to resolve everything all at once. What is one small thing you can let go of for the next hour?"
        elif "thank" in msg_lower or "feeling better" in msg_lower:
            core_reply = "I'm so glad to hear that! Celebrating these moments of ease is a wonderful way to build resilience. How can I support you for the rest of your day?"
        else:
            core_reply = (
                "It sounds like you're navigating quite a lot. Giving yourself permission to pause and feel what's present is an important step in wellness. "
                "How does your body feel right now as you write this?"
            )

        full_reply = f"{EMPATHETIC_RESPONSES[hash(user_message) % len(EMPATHETIC_RESPONSES)]} {core_reply}{action_suggestion_text}"
        
        return {
            "reply": full_reply,
            "sentiment_detected": "Empathetic Connection",
            "suggested_action": suggested_action,
            "crisis_flag": "normal"
        }

therapist_llm = TherapistLLM()
