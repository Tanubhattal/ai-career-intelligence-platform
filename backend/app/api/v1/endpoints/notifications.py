from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.user import User
from app.models.notification import Notification
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

DEFAULT_NOTIFICATIONS = [
    {
        "id": 1,
        "title": "💧 Hydration Reminder",
        "message": "Time for a fresh glass of water to refresh your focus!",
        "type": "hydration",
        "is_read": False,
        "time": "10 mins ago"
    },
    {
        "id": 2,
        "title": "🧘 Afternoon Meditation",
        "message": "Your 10-min stress relief meditation session is ready.",
        "type": "meditation",
        "is_read": False,
        "time": "1 hour ago"
    },
    {
        "id": 3,
        "title": "✨ Daily Affirmation",
        "message": "“Peace comes from within. Do not seek it without.”",
        "type": "quote",
        "is_read": True,
        "time": "3 hours ago"
    }
]

@router.get("/list")
def get_notifications(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    notifs = db.query(Notification).filter(Notification.user_id == current_user.id).order_by(Notification.created_at.desc()).all()
    if not notifs:
        return DEFAULT_NOTIFICATIONS
    return notifs

@router.put("/mark-read/{notification_id}")
def mark_as_read(
    notification_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    notif = db.query(Notification).filter(Notification.id == notification_id, Notification.user_id == current_user.id).first()
    if notif:
        notif.is_read = True
        db.commit()
    return {"status": "success"}
