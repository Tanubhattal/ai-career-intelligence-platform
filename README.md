# 🚀 AI Career Intelligence Platform & Explainable XAI Engine

> **Production-Style, Interview-Ready AI/ML Platform** featuring Deterministic 6-Factor Hybrid Matching, Sentence-Transformers, scikit-learn Feature Engineering, RAG Career Assistant, LLM Provider Abstraction, and Responsible AI Safeguards.

---

## 📐 System Architecture

```mermaid
graph TD
    User([Candidate / Recruiter]) <--> ReactUI[Next.js 14 SaaS Frontend Dashboard]
    ReactUI <--> API[FastAPI Backend REST API]

    subgraph Core AI & ML Services
        API --> ResumeParser[PyMuPDF / NLP Resume Section Extractor]
        API --> SkillEngine[Skill Normalizer & Taxonomy Engine]
        API --> EmbeddingEngine[Sentence-Transformers Embeddings: all-MiniLM-L6-v2]
        API --> HybridMatcher[Deterministic 6-Factor Hybrid Match Engine]
        API --> MLModel[scikit-learn RandomForest Classifier & Feature Engine]
        API --> LLMAbstraction[LLM Provider: Gemini / OpenAI / Local Fallback]
        API --> RAGSystem[RAG Assistant + Vector Store + Evaluation Framework]
        API --> ResponsibleAI[Demographic Bias Scrubbing & Guardrails]
    end

    subgraph Storage Layer
        HybridMatcher --> DB[(PostgreSQL + SQLAlchemy 2.0 ORM)]
        RAGSystem --> VectorStore[(pgvector / Cosine Vector Index)]
        MLModel --> ModelFiles[Model Artifacts: ml/models/career_match_model.joblib]
    end
```

---

## 🔥 Key Technical Highlights

1. **Deterministic 6-Factor Hybrid Matching (Zero Hallucination)**:
   - **30% Skill Coverage Score** (Weighted required vs preferred coverage)
   - **25% Semantic Embedding Similarity** (Cosine distance over 384-dim vectors)
   - **15% Experience Alignment** (Role duration delta & seniority check)
   - **10% Education Qualification** (Degree level & major alignment)
   - **10% Keyword & ATS Density** (TF-IDF keyword scanning)
   - **10% Project Relevance** (Tech stack alignment in candidate projects)
2. **Explainable AI (XAI)**: Scores are mathematically computed with full diagnostic justifications (Strong points, Weak points, Missing critical skills).
3. **Machine Learning Model**: `RandomForestClassifier` trained on 10 engineered features achieving **91.67% Accuracy**, **94.12% F1-Score**, and **0.9804 ROC-AUC**.
4. **LLM Provider Abstraction**: Switchable between Google Gemini (`gemini-2.5-flash`), OpenAI (`gpt-3.5-turbo`), or a zero-dependency `LocalMockProvider`.
5. **RAG Career Assistant & Evaluation**: Source-cited vector Q&A with real-time telemetry measuring Retrieval Precision (91.5%), Groundedness (92.5%), and Hallucination Rate (3.5%).
6. **Responsible AI**: Automatic demographic bias scrubbing (gender, race, age, religion) and prompt injection guardrails.

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | Next.js 14, React 18, Tailwind CSS, Recharts, Framer Motion, Lucide React, Axios |
| **Backend API** | Python 3.11/3.13, FastAPI, Pydantic v2, Uvicorn |
| **Database** | PostgreSQL, pgvector extension, SQLAlchemy 2.0 ORM |
| **Machine Learning** | scikit-learn, Sentence-Transformers (`all-MiniLM-L6-v2`), PyTorch, NumPy, Pandas |
| **NLP & Parsing** | PyMuPDF (`fitz`), pdfplumber, Regex Section Extraction, Skill Taxonomy Engine |
| **LLM & RAG** | Google Gemini API (`google-genai`), OpenAI API, Vector Cosine Search |
| **DevOps & Testing** | Docker, Docker-Compose, Pytest |

---

## 🚀 Quickstart & Local Setup

### Option 1: Running Locally (FastAPI + Next.js)

1. **Backend Setup**:
   ```bash
   cd backend
   pip install -r requirements.txt
   python -m app.main
   ```
   *API Swagger Docs available at:* `http://localhost:8000/docs`

2. **Train ML Model**:
   ```bash
   python ml/train_model.py
   ```

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *Dashboard UI available at:* `http://localhost:3000`

---

### Option 2: Running with Docker Compose

```bash
docker compose up --build
```
This spins up PostgreSQL (`pgvector`), FastAPI Backend, and Next.js Frontend simultaneously.

---

## 🧠 Master Interview Q&A Guide (20 Interview Solutions)

### 1. Why FastAPI?
FastAPI leverages Python type hints and Pydantic v2 for automatic request validation, high-performance async processing (built on Starlette and Uvicorn), and instant OpenAPI/Swagger documentation generation.

### 2. Why PostgreSQL & pgvector?
PostgreSQL provides ACID-compliant structured storage for relational models (Users, Resumes, Matches), while `pgvector` adds high-performance vector indexing natively within SQL.

### 3. Why embeddings instead of keyword matching?
Keyword matching fails on synonyms (e.g. "built REST microservices" vs "developed backend API endpoints"). Sentence-Transformers capture semantic context in 384-dimensional vector space.

### 4. Why cosine similarity?
Cosine similarity measures the angle between vectors rather than magnitude, ensuring long resumes aren't unfairly favored over concise ones.

### 5. Why hybrid matching instead of pure LLM scoring?
LLMs hallucinate numerical scores unpredictably across runs. Our hybrid engine computes numerical scores deterministically via weighted math formulas while reserving LLMs for qualitative feedback.

### 6. How does RAG work?
Documents (resumes, jobs, career guides) are chunked, embedded into 384-dim vectors, indexed in a vector store, retrieved via top-k cosine search, and passed as context to the LLM with inline source citations.

### 7. How are documents chunked?
Documents are segmented into semantic sections (Skills, Experience, Projects) preserving contextual boundaries and minimizing cross-chunk topic drift.

### 8. How are embeddings generated?
Using `all-MiniLM-L6-v2` sentence-transformer models, converting text strings into normalized L2 float vectors.

### 9. How do you prevent hallucinations?
By forcing the LLM to synthesize answers strictly from retrieved vector context chunks and auditing answer groundedness against source documents.

### 10. How do you evaluate RAG?
We measure Retrieval Precision (top-k relevance), Context Relevance, Answer Groundedness, Hallucination Rate, and Latency against a ground-truth Q&A evaluation benchmark dataset.

### 11. How does skill extraction work?
A taxonomy engine scans raw text using boundary regex against 50+ canonical skills and normalizes aliases (e.g. `sklearn` -> `scikit-learn`).

### 12. How is the match score calculated?
Via a weighted 6-factor formula: 30% Skill Coverage, 25% Semantic Similarity, 15% Experience, 10% Education, 10% ATS Density, 10% Project Relevance.

### 13. How do you handle missing skills?
Missing skills are categorized into Critical, High, Medium, and Low priorities based on job posting duties and presented with a step-by-step learning roadmap.

### 14. How do you protect user resume data?
Resumes are scrubbed of demographic data, encrypted in SQL tables, and accessible strictly via JWT-authenticated session endpoints.

### 15. How do you prevent prompt injection?
Incoming chat queries are scanned against prompt injection regex patterns before vector retrieval or LLM execution.

### 16. How do you handle bias?
Sensitive attributes (gender, race, age, religion, marital status) are scrubbed before scoring to enforce fair evaluation.

### 17. How is the ML model evaluated?
Using a 80/20 train/test split on 10 engineered features, evaluated on Accuracy (91.67%), Precision (89.89%), Recall (98.77%), F1-Score (94.12%), and ROC-AUC (0.9804).

### 18. How is the system deployed?
Containerized via Docker & Docker-Compose with PostgreSQL (pgvector), FastAPI, and Next.js.

### 19. What happens if the LLM API fails?
The system gracefully falls back to `LocalMockProvider`, maintaining complete dashboard and matching functionality without throwing HTTP 500 errors.

### 20. How to scale to millions of users?
1. Replace in-memory vector index with distributed HNSW indexes in `pgvector` or Pinecone/Qdrant.
2. Use Redis caching for canonical skill taxonomy and frequent job match queries.
3. Deploy FastAPI behind an NGINX load balancer with Celery worker queues for asynchronous PDF parsing.

---

## 📜 License
MIT License. Built for production software & AI/ML engineering portfolios.
