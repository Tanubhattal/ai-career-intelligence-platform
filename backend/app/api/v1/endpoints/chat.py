from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.models.user import User
from app.models.rag import ChatSession, ChatMessage
from app.schemas.chat import ChatRequest, ChatResponse, ChatMessageResponse
from app.rag.rag_service import rag_service
from app.core.responsible_ai import responsible_ai
from app.api.v1.endpoints.deps import get_current_or_demo_user

router = APIRouter()


@router.post("/", response_model=ChatResponse)
def ask_career_assistant(
    chat_in: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    if responsible_ai.detect_prompt_injection(chat_in.question):
        return ChatResponse(
            session_id=chat_in.session_id or 1,
            question=chat_in.question,
            answer="[Security Guardrail]: System prompt modification or prompt injection attempt detected. Query was blocked according to Responsible AI guidelines.",
            citations=[],
            retrieval_score=0.0
        )

    session_id = chat_in.session_id
    if not session_id:
        new_session = ChatSession(user_id=current_user.id, title=f"Query: {chat_in.question[:30]}")
        db.add(new_session)
        db.commit()
        db.refresh(new_session)
        session_id = new_session.id

    user_msg = ChatMessage(session_id=session_id, role="user", content=chat_in.question)
    db.add(user_msg)
    db.commit()

    rag_res = rag_service.answer_question(
        chat_in.question,
        resume_id=chat_in.resume_id,
        job_id=chat_in.job_id,
        db=db
    )

    citations_data = [c.model_dump() for c in rag_res["citations"]]
    assistant_msg = ChatMessage(
        session_id=session_id,
        role="assistant",
        content=rag_res["answer"],
        citations=citations_data,
        retrieval_score=rag_res["retrieval_score"]
    )
    db.add(assistant_msg)
    db.commit()

    return ChatResponse(
        session_id=session_id,
        question=chat_in.question,
        answer=rag_res["answer"],
        citations=rag_res["citations"],
        retrieval_score=rag_res["retrieval_score"]
    )


@router.get("/sessions/{session_id}/messages", response_model=List[ChatMessageResponse])
def get_session_messages(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_or_demo_user)
):
    session = db.query(ChatSession).filter(ChatSession.id == session_id, ChatSession.user_id == current_user.id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Chat session not found")

    messages = db.query(ChatMessage).filter(ChatMessage.session_id == session_id).order_by(ChatMessage.created_at.asc()).all()
    return messages
