from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    sender = Column(String, nullable=False) # 'user' or 'assistant'
    message = Column(Text, nullable=False)
    sentiment_detected = Column(String, nullable=True) # Calm, Distressed, Neutral, Joyful
    suggested_action = Column(String, nullable=True) # breathing, meditation, journal, break
    crisis_flag = Column(String, default="normal") # normal, elevated, crisis_referral
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="chat_histories")
