from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.user import User
from app.models.chat import ChatHistory
from app.schemas.recommendation import ChatMessageCreate, ChatMessageResponse
from app.services.therapist_llm import therapist_llm
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

@router.post("/chat", response_model=ChatMessageResponse)
def chat_with_therapist(
    msg_in: ChatMessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # 1. Save user message to database
    user_msg_entry = ChatHistory(
        user_id=current_user.id,
        sender="user",
        message=msg_in.message
    )
    db.add(user_msg_entry)
    db.commit()
    
    # 2. Fetch last 5 conversation items for memory context
    recent_chat = db.query(ChatHistory).filter(ChatHistory.user_id == current_user.id).order_by(ChatHistory.timestamp.desc()).limit(6).all()
    history_ctx = [{"sender": c.sender, "message": c.message} for c in reversed(recent_chat)]
    
    # 3. Generate empathetic therapist reply
    res = therapist_llm.generate_response(msg_in.message, history=history_ctx)
    
    # 4. Save AI assistant response
    ai_msg_entry = ChatHistory(
        user_id=current_user.id,
        sender="assistant",
        message=res["reply"],
        sentiment_detected=res["sentiment_detected"],
        suggested_action=res["suggested_action"],
        crisis_flag=res["crisis_flag"]
    )
    db.add(ai_msg_entry)
    db.commit()
    db.refresh(ai_msg_entry)
    
    return ai_msg_entry

@router.get("/history", response_model=List[ChatMessageResponse])
def get_chat_history(
    limit: int = 40,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    chats = db.query(ChatHistory).filter(ChatHistory.user_id == current_user.id).order_by(ChatHistory.timestamp.asc()).all()
    return chats
