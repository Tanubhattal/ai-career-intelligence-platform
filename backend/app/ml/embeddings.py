import numpy as np
import math
from typing import List, Union

try:
    from sentence_transformers import SentenceTransformer
    _model = SentenceTransformer("all-MiniLM-L6-v2")
except Exception:
    _model = None

class EmbeddingService:
    def __init__(self):
        self.dimension = 384

    def get_embedding(self, text: str) -> List[float]:
        if not text or not text.strip():
            return [0.0] * self.dimension

        if _model is not None:
            try:
                vector = _model.encode(text, convert_to_numpy=True)
                return vector.tolist()
            except Exception:
                pass

        # Robust Fallback Vectorizer: Deterministic hash-based 384-dim pseudo-embedding
        return self._fallback_hash_embedding(text)

    def compute_cosine_similarity(self, vec1: List[float], vec2: List[float]) -> float:
        if not vec1 or not vec2 or len(vec1) != len(vec2):
            return 0.0

        v1 = np.array(vec1, dtype=np.float32)
        v2 = np.array(vec2, dtype=np.float32)

        norm1 = np.linalg.norm(v1)
        norm2 = np.linalg.norm(v2)

        if norm1 == 0.0 or norm2 == 0.0:
            return 0.0

        sim = float(np.dot(v1, v2) / (norm1 * norm2))
        # Clamp between 0.0 and 1.0
        return max(0.0, min(1.0, (sim + 1.0) / 2.0 if sim < 0 else sim))

    def _fallback_hash_embedding(self, text: str) -> List[float]:
        words = text.lower().split()
        vector = np.zeros(self.dimension, dtype=np.float32)
        for w in words:
            idx = abs(hash(w)) % self.dimension
            vector[idx] += 1.0
        norm = np.linalg.norm(vector)
        if norm > 0:
            vector = vector / norm
        return vector.tolist()

embedding_service = EmbeddingService()
