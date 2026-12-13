import time
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from app.rag.vector_store import vector_store
from app.llm.provider import get_llm_provider
from app.schemas.chat import CitationSchema


class RAGService:
    def __init__(self):
        self._seed_default_career_knowledge()

    def _seed_default_career_knowledge(self):
        default_docs = [
            {
                "id": "guide_da_1",
                "content": "For Data Analyst roles, core skills include SQL (joins, CTEs, window functions), Excel (Pivot Tables, XLOOKUP, Power Query), BI tools (Power BI with DAX, Tableau), Python (Pandas, NumPy, Matplotlib/Seaborn), Statistics, A/B Testing, and ETL data cleaning.",
                "metadata": {"source_title": "Data Analyst Career & Skill Playbook", "doc_type": "career_guide"}
            },
            {
                "id": "guide_da_2",
                "content": "Data Analyst interviews focus on SQL analytical queries (window functions, cohort retention, funnel conversion), KPI definition, dashboard storytelling in Power BI/Tableau, hypothesis testing, and A/B test evaluation.",
                "metadata": {"source_title": "Data Analytics Interview Prep Guide", "doc_type": "interview_prep"}
            },
            {
                "id": "guide_1",
                "content": "For AI/ML Engineering roles, candidates must master Python, scikit-learn, PyTorch or TensorFlow, SQL, REST APIs (FastAPI/Flask), Docker containerization, and RAG architectures.",
                "metadata": {"source_title": "AI/ML Career Preparation Guide", "doc_type": "career_guide"}
            },
            {
                "id": "guide_2",
                "content": "To score high on ATS (Applicant Tracking Systems), format experience bullet points using strong action verbs and include quantifiable metrics (e.g. 'Reduced reporting time by 40%'). Ensure canonical skills appear naturally in bullet text.",
                "metadata": {"source_title": "ATS Optimization & Resume Guide", "doc_type": "career_guide"}
            },
            {
                "id": "guide_3",
                "content": "System design interviews for Full-Stack AI & Data Engineering roles evaluate microservices vs monolithic trade-offs, database indexing, ETL pipeline reliability, and vector embedding retrieval latency.",
                "metadata": {"source_title": "System Design & Engineering Playbook", "doc_type": "interview_prep"}
            }
        ]
        vector_store.add_chunks(default_docs)

    def index_resume(self, resume_id: int, resume_data: Dict[str, Any]):
        if not resume_data:
            return
        skills = ", ".join(resume_data.get("skills", []))
        chunks = [
            {
                "id": f"resume_{resume_id}_skills",
                "content": f"Candidate Resume Skills: {skills}",
                "metadata": {"source_title": "Candidate Resume (Skills)", "doc_type": "resume", "resume_id": resume_id}
            }
        ]
        if resume_data.get("summary"):
            chunks.append({
                "id": f"resume_{resume_id}_summary",
                "content": f"Candidate Summary: {resume_data['summary']}",
                "metadata": {"source_title": "Candidate Resume (Summary)", "doc_type": "resume", "resume_id": resume_id}
            })
        for idx, exp in enumerate(resume_data.get("experience", [])):
            chunks.append({
                "id": f"resume_{resume_id}_exp_{idx}",
                "content": f"Candidate Experience: {exp.get('role')} at {exp.get('company')} ({exp.get('duration', '')}). " + " ".join(exp.get("highlights", [])),
                "metadata": {"source_title": f"Candidate Resume (Experience: {exp.get('role')})", "doc_type": "resume", "resume_id": resume_id}
            })
        for idx, proj in enumerate(resume_data.get("projects", [])):
            chunks.append({
                "id": f"resume_{resume_id}_proj_{idx}",
                "content": f"Candidate Project: {proj.get('title')}. Tech: {', '.join(proj.get('technologies', []))}. {proj.get('description', '')}",
                "metadata": {"source_title": f"Candidate Resume (Project: {proj.get('title')})", "doc_type": "resume", "resume_id": resume_id}
            })
        vector_store.add_chunks(chunks)

    def index_job(self, job_id: int, job_data: Dict[str, Any]):
        if not job_data:
            return
        chunks = [
            {
                "id": f"job_{job_id}_requirements",
                "content": (
                    f"Job Title: {job_data.get('title')}. "
                    f"Required Skills: {', '.join(job_data.get('required_skills', []))}. "
                    f"Preferred Skills: {', '.join(job_data.get('preferred_skills', []))}. "
                    f"Responsibilities: {'; '.join(job_data.get('responsibilities', [])[:3])}"
                ),
                "metadata": {"source_title": f"Job Requirement ({job_data.get('title')})", "doc_type": "job", "job_id": job_id}
            }
        ]
        vector_store.add_chunks(chunks)

    def ensure_indexed(self, db: Optional[Session], resume_id: Optional[int], job_id: Optional[int]):
        if not db:
            return
        if resume_id is not None and not vector_store.has_chunk_prefix(f"resume_{resume_id}_"):
            from app.models.resume import Resume
            res = db.query(Resume).filter(Resume.id == resume_id).first()
            if res and res.structured_data:
                self.index_resume(res.id, res.structured_data)
        if job_id is not None and not vector_store.has_chunk_prefix(f"job_{job_id}_"):
            from app.models.job import JobDescription
            job = db.query(JobDescription).filter(JobDescription.id == job_id).first()
            if job and job.structured_data:
                self.index_job(job.id, job.structured_data)

    def answer_question(
        self,
        question: str,
        resume_id: Optional[int] = None,
        job_id: Optional[int] = None,
        db: Optional[Session] = None
    ) -> Dict[str, Any]:
        start_time = time.time()
        self.ensure_indexed(db, resume_id, job_id)

        results = vector_store.search(question, top_k=4, resume_id=resume_id, job_id=job_id)

        # Ensure active resume skills & job requirement chunks are included if present
        context_snippets = []
        citations = []
        seen_ids = set()
        avg_score = 0.0

        for chunk, score in results:
            cid = chunk.get("id")
            seen_ids.add(cid)
            meta = chunk["metadata"]
            context_snippets.append(f"[{meta['source_title']}]: {chunk['content']}")
            citations.append(CitationSchema(
                source_title=meta["source_title"],
                doc_type=meta["doc_type"],
                chunk_snippet=chunk["content"][:180] + ("..." if len(chunk["content"]) > 180 else ""),
                relevance_score=round(score, 3)
            ))
            avg_score += score

        if resume_id is not None:
            for key, c in vector_store.chunks_by_id.items():
                if key.startswith(f"resume_{resume_id}_") and key not in seen_ids:
                    context_snippets.append(f"[{c['metadata']['source_title']}]: {c['content']}")
                    seen_ids.add(key)
        if job_id is not None:
            key = f"job_{job_id}_requirements"
            if key in vector_store.chunks_by_id and key not in seen_ids:
                c = vector_store.chunks_by_id[key]
                context_snippets.append(f"[{c['metadata']['source_title']}]: {c['content']}")
                seen_ids.add(key)

        if results:
            avg_score /= len(results)

        context_str = "\n".join(context_snippets)
        prompt = (
            f"Context Information:\n{context_str}\n\n"
            f"User Question: {question}\n\n"
            f"Answer the candidate's question accurately using the provided context. Include source citations where relevant."
        )

        llm = get_llm_provider()
        system_prompt = "You are an AI Career Assistant. Provide helpful, accurate advice grounded in the retrieved resume and job context."
        raw_answer = llm.generate_completion(prompt, system_prompt=system_prompt)

        latency = round(time.time() - start_time, 3)

        return {
            "question": question,
            "answer": raw_answer,
            "citations": citations,
            "retrieval_score": round(avg_score, 3),
            "latency": latency
        }


rag_service = RAGService()
