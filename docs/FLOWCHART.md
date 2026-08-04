# MindSeren AI – Process Flowchart

```mermaid
flowchart TD
    Start([User Visits MindSeren AI]) --> AuthCheck{Authenticated?}
    AuthCheck -- No --> LoginModal[Login / Register / Google Auth]
    LoginModal --> OnboardingCheck{Profile Completed?}
    AuthCheck -- Yes --> OnboardingCheck
    
    OnboardingCheck -- No --> OnboardingWizard[Complete 12-Step Wellness Profile]
    OnboardingWizard --> Dashboard[Wellness Dashboard]
    OnboardingCheck -- Yes --> Dashboard

    Dashboard --> Choice{User Action}

    Choice -- Journal Entry --> WriteJournal[Write Journal / Voice Note]
    WriteJournal --> EmotionEngine[Run Emotion Classifier & NLP Extractor]
    EmotionEngine --> SaveJournal[Save Journal + Highlight Emotions & Habits]
    SaveJournal --> XPBonus[Award +50 XP & Update Streak]
    XPBonus --> Dashboard

    Choice -- AI Therapist Chat --> SendMsg[Send Message to Sereni AI]
    SendMsg --> SafetyGuard{Crisis Keywords?}
    SafetyGuard -- Yes --> EmergencyHelpline[Trigger 24/7 Helpline & Crisis Referral]
    SafetyGuard -- No --> GenEmpathy[Generate Empathetic CBT Response & Action Suggestion]
    GenEmpathy --> RenderChat[Render Reply & Quick Action Buttons]

    Choice -- Guided Meditation --> SelectTrack[Choose 5/10/15 min Audio / Soundscape]
    SelectTrack --> PlayAudio[Play Audio & Synthesize Ambient Waves]
    PlayAudio --> TrackComplete[Complete Session -> Award XP & Mindfulness Mins]
    TrackComplete --> Dashboard
```
