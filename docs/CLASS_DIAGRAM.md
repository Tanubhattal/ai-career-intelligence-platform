# AI Career Intelligence Platform – Class Diagram

```mermaid
classDiagram
    class ResumeParserService {
        +extract_text_from_pdf(file_bytes, filename) str
        +parse_resume_text(text) Dict
    }

    class SkillExtractorService {
        +load_taxonomy(path)
        +normalize_skill(skill) str
        +extract_skills_from_text(text) List~str~
        +categorize_skills(skills) Dict
    }

    class JobAnalyzerService {
        +analyze_job_description(title, description_text, company) Dict
    }

    class HybridMatchingEngineService {
        +calculate_match(resume_data, job_data, weights) Dict
    }

    class RAGService {
        +index_resume(resume_id, resume_data)
        +index_job(job_id, job_data)
        +answer_question(question, resume_id, job_id, db) Dict
    }

    class LLMProvider {
        <<abstract>>
        +generate_completion(prompt, system_prompt) str
        +analyze_resume_improvement(resume_data, job_data) Dict
    }

    ResumeParserService --> SkillExtractorService
    JobAnalyzerService --> SkillExtractorService
    HybridMatchingEngineService --> SkillExtractorService
    RAGService --> LLMProvider
```
