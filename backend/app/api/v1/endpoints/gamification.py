from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.models.gamification import UserAchievement
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

DEFAULT_BADGES = [
    {"id": "b1", "name": "First Step", "desc": "Log your first journal entry", "icon": "🌱", "unlocked": True},
    {"id": "b2", "name": "Zen Master", "desc": "Complete 30 mindfulness minutes", "icon": "🧘", "unlocked": True},
    {"id": "b3", "name": "7-Day Streak", "desc": "Maintain a 7-day wellness check-in streak", "icon": "🔥", "unlocked": True},
    {"id": "b4", "name": "Night Serenity", "desc": "Complete 5 Sleep Meditations", "icon": "🌙", "unlocked": False},
    {"id": "b5", "name": "Emotional Pioneer", "desc": "Track mood for 14 consecutive days", "icon": "💎", "unlocked": False}
]

DEFAULT_CHALLENGES = [
    {"id": "c1", "title": "Daily Breath Reset", "desc": "Complete 1 breathing session today", "xp": 50, "progress": 1, "total": 1, "completed": True},
    {"id": "c2", "title": "Mindful Reflector", "desc": "Write 2 journal entries this week", "xp": 100, "progress": 1, "total": 2, "completed": False},
    {"id": "c3", "title": "Hydration Target", "desc": "Log hydration target for 3 days", "xp": 75, "progress": 2, "total": 3, "completed": False}
]

@router.get("/status")
def get_gamification_status(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ach = db.query(UserAchievement).filter(UserAchievement.user_id == current_user.id).first()
    if not ach:
        ach = UserAchievement(
            user_id=current_user.id,
            xp_points=250,
            level=2,
            current_streak=5,
            longest_streak=7,
            mindfulness_minutes=60,
            unlocked_badges=DEFAULT_BADGES,
            active_challenges=DEFAULT_CHALLENGES
        )
        db.add(ach)
        db.commit()
        db.refresh(ach)

    next_level_xp = ach.level * 150
    return {
        "xp_points": ach.xp_points,
        "level": ach.level,
        "next_level_xp": next_level_xp,
        "current_streak": ach.current_streak,
        "longest_streak": ach.longest_streak,
        "mindfulness_minutes": ach.mindfulness_minutes,
        "badges": ach.unlocked_badges or DEFAULT_BADGES,
        "challenges": ach.active_challenges or DEFAULT_CHALLENGES
    }

@router.get("/leaderboard")
def get_leaderboard(db: Session = Depends(get_db)):
    top_achievements = db.query(UserAchievement).order_by(UserAchievement.xp_points.desc()).limit(10).all()
    results = []
    for i, a in enumerate(top_achievements):
        user = db.query(User).filter(User.id == a.user_id).first()
        results.append({
            "rank": i + 1,
            "name": user.full_name if user else f"Serene Explorer #{a.user_id}",
            "level": a.level,
            "xp_points": a.xp_points,
            "streak": a.current_streak
        })
    return results
