from pydantic import BaseModel
from typing import List, Dict, Any

class MLMetricsSchema(BaseModel):
    model_name: str
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    roc_auc: float
    total_samples: int

class RAGEvaluationSchema(BaseModel):
    retrieval_precision: float
    context_relevance: float
    answer_groundedness: float
    hallucination_rate: float
    avg_latency_seconds: float

class SystemTelemetrySchema(BaseModel):
    api_avg_latency_ms: float
    parsing_success_rate: float
    active_resumes_count: int
    active_jobs_count: int
    total_matches_evaluated: int
    llm_provider_active: str

class EvaluationMetricsResponse(BaseModel):
    ml_metrics: MLMetricsSchema
    rag_metrics: RAGEvaluationSchema
    telemetry: SystemTelemetrySchema
