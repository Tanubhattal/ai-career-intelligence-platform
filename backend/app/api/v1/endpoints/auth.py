from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import verify_password, get_password_hash, create_access_token
from app.models.user import User
from app.models.gamification import UserAchievement
from app.schemas.user import UserCreate, UserLogin, Token, UserResponse, UserProfileUpdate
from app.api.v1.endpoints.deps import get_current_user

router = APIRouter()

@router.post("/register", response_model=Token)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_in.email).first()
    if user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists."
        )
    
    hashed_pwd = get_password_hash(user_in.password)
    new_user = User(
        email=user_in.email,
        hashed_password=hashed_pwd,
        full_name=user_in.full_name or user_in.email.split("@")[0].capitalize()
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # Initialize achievement record for gamification
    achievement = UserAchievement(
        user_id=new_user.id,
        xp_points=100,
        level=1,
        unlocked_badges=[{"id": "welcome", "name": "Mindful Journey Begun", "icon": "🌟"}]
    )
    db.add(achievement)
    db.commit()
    
    access_token = create_access_token(subject=new_user.id)
    return {"access_token": access_token, "token_type": "bearer", "user": new_user}

@router.post("/login", response_model=Token)
def login(user_in: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_in.email).first()
    if not user or not verify_password(user_in.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password."
        )
    
    access_token = create_access_token(subject=user.id)
    return {"access_token": access_token, "token_type": "bearer", "user": user}

@router.post("/google-login", response_model=Token)
def google_login(email: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = User(
            email=email,
            hashed_password=get_password_hash("google_oauth_dummy_pass"),
            full_name=email.split("@")[0].capitalize()
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        
        achievement = UserAchievement(
            user_id=user.id,
            xp_points=100,
            level=1,
            unlocked_badges=[{"id": "welcome", "name": "Mindful Journey Begun", "icon": "🌟"}]
        )
        db.add(achievement)
        db.commit()

    access_token = create_access_token(subject=user.id)
    return {"access_token": access_token, "token_type": "bearer", "user": user}

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user
