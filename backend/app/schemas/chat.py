from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class ChatRequest(BaseModel):
    session_id: Optional[int] = None
    resume_id: Optional[int] = None
    job_id: Optional[int] = None
    question: str

class CitationSchema(BaseModel):
    source_title: str
    doc_type: str
    chunk_snippet: str
    relevance_score: float

class ChatResponse(BaseModel):
    session_id: int
    question: str
    answer: str
    citations: List[CitationSchema] = []
    retrieval_score: float = 0.0

class ChatMessageResponse(BaseModel):
    id: int
    role: str
    content: str
    citations: Optional[List[Dict[str, Any]]] = []
    created_at: datetime
