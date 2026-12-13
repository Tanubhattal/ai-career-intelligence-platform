from typing import List, Dict, Any, Tuple, Optional
from app.ml.embeddings import embedding_service


class InMemoryVectorStore:
    def __init__(self):
        # Dict keyed by chunk id to prevent duplicates on re-index
        self.chunks_by_id: Dict[str, Dict[str, Any]] = {}

    def add_chunks(self, chunks: List[Dict[str, Any]]):
        for c in chunks:
            if "embedding" not in c or not c["embedding"]:
                c["embedding"] = embedding_service.get_embedding(c["content"])
            chunk_id = c.get("id") or f"chunk_{len(self.chunks_by_id)}"
            self.chunks_by_id[chunk_id] = c

    def has_chunk_prefix(self, prefix: str) -> bool:
        return any(cid.startswith(prefix) for cid in self.chunks_by_id.keys())

    def search(
        self,
        query: str,
        top_k: int = 4,
        resume_id: Optional[int] = None,
        job_id: Optional[int] = None
    ) -> List[Tuple[Dict[str, Any], float]]:
        if not self.chunks_by_id:
            return []

        query_emb = embedding_service.get_embedding(query)
        scored: List[Tuple[Dict[str, Any], float]] = []

        for cid, chunk in self.chunks_by_id.items():
            meta = chunk.get("metadata", {})
            doc_type = meta.get("doc_type")

            # Keep general guides + only the active resume/job chunks when specified
            if resume_id is not None and doc_type == "resume":
                if meta.get("resume_id") not in (None, resume_id):
                    continue
            if job_id is not None and doc_type == "job":
                if meta.get("job_id") not in (None, job_id):
                    continue

            sim = embedding_service.compute_cosine_similarity(query_emb, chunk["embedding"])
            # Slight boost for active resume & job chunks so user-specific context surfaces reliably
            if (resume_id is not None and meta.get("resume_id") == resume_id) or (
                job_id is not None and meta.get("job_id") == job_id
            ):
                sim = min(1.0, sim + 0.08)

            scored.append((chunk, sim))

        scored.sort(key=lambda x: x[1], reverse=True)
        return scored[:top_k]

    def clear(self):
        self.chunks_by_id.clear()


vector_store = InMemoryVectorStore()
