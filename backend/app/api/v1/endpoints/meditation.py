from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.models.user import User
from app.models.meditation import MeditationTrack, MeditationHistory
from app.models.gamification import UserAchievement
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

SEED_TRACKS = [
    {
        "id": 1,
        "title": "5-Minute Stress Release Breathing",
        "category": "Stress Relief",
        "duration_minutes": 5,
        "ambient_type": "Rain",
        "description": "Quick mindful decompression session to ease physical tension and reset your focus.",
        "instructor": "Sereni AI Practitioner",
        "is_featured": True
    },
    {
        "id": 2,
        "title": "10-Minute Deep Delta Sleep Wave",
        "category": "Sleep Meditation",
        "duration_minutes": 10,
        "ambient_type": "Ocean",
        "description": "Soothing ocean binaural soundscapes guided by gentle progressive relaxation.",
        "instructor": "Dr. Elena Vance",
        "is_featured": True
    },
    {
        "id": 3,
        "title": "15-Minute Overthinking & Anxiety Calm",
        "category": "Anxiety Relief",
        "duration_minutes": 15,
        "ambient_type": "Forest",
        "description": "Guided grounding exercise targeting cognitive rumination and nervous system calmness.",
        "instructor": "Sereni AI Practitioner",
        "is_featured": True
    },
    {
        "id": 4,
        "title": "10-Minute Deep Focus & Mental Clarity",
        "category": "Focus Meditation",
        "duration_minutes": 10,
        "ambient_type": "Nature",
        "description": "Enhance concentration and flow state with theta waves and mindful breathing.",
        "instructor": "Alex Thorne",
        "is_featured": False
    },
    {
        "id": 5,
        "title": "Forest Rain Soundscape",
        "category": "Soundscapes",
        "duration_minutes": 15,
        "ambient_type": "Rain",
        "description": "Pure high-definition forest rain soundscape synthesized for deep relaxation.",
        "instructor": "Ambient Nature",
        "is_featured": True
    }
]

@router.get("/tracks")
def get_meditation_tracks(
    category: Optional[str] = None,
    duration: Optional[int] = None,
    db: Session = Depends(get_db)
):
    tracks = db.query(MeditationTrack).all()
    if not tracks:
        # Seed initial tracks into DB if empty
        for item in SEED_TRACKS:
            t = MeditationTrack(
                title=item["title"],
                category=item["category"],
                duration_minutes=item["duration_minutes"],
                ambient_type=item["ambient_type"],
                description=item["description"],
                instructor=item["instructor"],
                is_featured=item["is_featured"]
            )
            db.add(t)
        db.commit()
        tracks = db.query(MeditationTrack).all()
        
    filtered = tracks
    if category and category != "All":
        filtered = [t for t in filtered if t.category == category]
    if duration:
        filtered = [t for t in filtered if t.duration_minutes == duration]
        
    return filtered

@router.post("/complete/{track_id}")
def complete_meditation(
    track_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    track = db.query(MeditationTrack).filter(MeditationTrack.id == track_id).first()
    dur = track.duration_minutes if track else 10
    
    history_entry = MeditationHistory(
        user_id=current_user.id,
        track_id=track_id,
        completed_minutes=dur,
        finished=True
    )
    db.add(history_entry)
    
    # Reward XP & update mindfulness minutes
    ach = db.query(UserAchievement).filter(UserAchievement.user_id == current_user.id).first()
    if ach:
        ach.xp_points += dur * 10
        ach.mindfulness_minutes += dur
        ach.level = min(50, 1 + (ach.xp_points // 100))
        db.add(ach)
        
    db.commit()
    return {"message": "Meditation completed!", "xp_gained": dur * 10, "minutes_added": dur}
