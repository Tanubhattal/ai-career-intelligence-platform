from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.core.security import get_password_hash
from app.models.user import User
from app.schemas.user import TokenPayload

reusable_oauth2 = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/auth/login"
)

optional_oauth2 = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/auth/login",
    auto_error=False
)


def _decode_user_from_token(db: Session, token: str) -> User:
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        token_data = TokenPayload(**payload)
        user_id = int(token_data.sub) if token_data.sub is not None else None
    except (JWTError, ValueError, TypeError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    return user


def get_or_create_demo_user(db: Session) -> User:
    demo_email = "analyst@careerintel.ai"
    user = db.query(User).filter(User.email == demo_email).first()
    if not user:
        user = User(
            email=demo_email,
            hashed_password=get_password_hash("Analyst@2026"),
            full_name="Data Analyst Candidate",
            role="candidate",
            is_active=True,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    return user


def get_current_user(
    db: Session = Depends(get_db),
    token: str = Depends(reusable_oauth2)
) -> User:
    return _decode_user_from_token(db, token)


def get_current_or_demo_user(
    db: Session = Depends(get_db),
    token: Optional[str] = Depends(optional_oauth2)
) -> User:
    """
    Authenticates via Bearer JWT if provided; otherwise resolves to the
    workspace demo Data Analyst user so interactive visitors can parse resumes,
    run matches, and query RAG without hitting 401 dead-ends.
    """
    if token:
        try:
            return _decode_user_from_token(db, token)
        except HTTPException:
            # Allow seamless fallback only if token is empty; reject invalid tokens
            raise
    return get_or_create_demo_user(db)
