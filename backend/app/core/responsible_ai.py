import re
from typing import Dict, Any, List

SENSITIVE_ATTRIBUTES = [
    r'\b(?:male|female|non-binary|gender|man|woman)\b',
    r'\b(?:single|married|divorced|marital status)\b',
    r'\b(?:religion|christian|muslim|hindu|jewish|buddhist)\b',
    r'\b(?:caste|ethnicity|race|nationality)\b',
    r'\b(?:dob|date of birth|age|years old)\b'
]

PROMPT_INJECTION_PATTERNS = [
    r'ignore previous instructions',
    r'system prompt',
    r'you are now',
    r'bypass security',
    r'admin mode'
]

class ResponsibleAIService:
    def sanitize_resume_data(self, text: str) -> str:
        """
        Scrubs protected demographic attributes to enforce fair, unbiased evaluation.
        """
        cleaned = text
        for pattern in SENSITIVE_ATTRIBUTES:
            cleaned = re.sub(pattern, '[SCRUBBED]', cleaned, flags=re.IGNORECASE)
        return cleaned

    def detect_prompt_injection(self, user_input: str) -> bool:
        """
        Detects prompt injection attempts in user input.
        """
        input_lower = user_input.lower()
        for pattern in PROMPT_INJECTION_PATTERNS:
            if re.search(pattern, input_lower):
                return True
        return False

    def get_decision_support_disclaimer(self) -> Dict[str, Any]:
        """
        Returns Responsible AI transparency metadata.
        """
        return {
            "disclaimer": "This platform provides algorithmic decision-support evaluations to assist job seekers and recruiters. It does NOT automatically determine employment or hiring outcomes.",
            "fairness_policy": "Protected demographic attributes (gender, race, age, religion) are excluded from scoring calculations.",
            "explainability": "All match scores are calculated deterministically via transparent weighted feature engineering.",
            "privacy": "User resume data is processed securely and is never shared without user consent."
        }

responsible_ai = ResponsibleAIService()
