from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.core.security import get_password_hash
from app.models.user import User
from app.models.resume import Resume
from app.models.job import JobDescription
from app.services.resume_parser import resume_parser
from app.services.job_analyzer import job_analyzer
from app.rag.rag_service import rag_service


SAMPLE_RESUMES = {
    1: {
        "filename": "Sample_Data_Analyst_Resume.pdf",
        "text": (
            "Tanu Bhattal\n"
            "Data Analyst | SQL • Power BI • Tableau • Excel • Python • Statistics\n"
            "Email: analyst@careerintel.ai | Phone: +91-9876543210 | India | github.com/Tanubhattal\n"
            "Summary:\n"
            "Analytical Data Analyst skilled in SQL, Advanced Excel, Power BI (DAX, Power Query), Tableau, Python (Pandas, NumPy, Matplotlib, Seaborn), Statistical Analysis, A/B Testing, Data Cleaning, and ETL reporting.\n"
            "Education:\n"
            "B.Tech in Computer Science & Data Analytics, 2022 - 2026 (8.9 CGPA)\n"
            "Experience:\n"
            "Data Analyst at InsightPulse Analytics (2 Years)\n"
            "- Queried 500K+ row transactional datasets using SQL (CTEs, Window Functions, PostgreSQL) to identify revenue churn cohorts, reducing churn by 14%.\n"
            "- Built automated executive KPI dashboards in Power BI (DAX, Power Query) and Tableau, cutting weekly manual reporting hours by 35%.\n"
            "- Conducted A/B testing, hypothesis testing, and Exploratory Data Analysis (EDA) in Python (Pandas, NumPy, Seaborn) and Microsoft Excel Pivot Tables.\n"
            "Projects:\n"
            "Customer Churn & Sales Forecasting Dashboard: Built end-to-end ETL cleaning pipeline in Python and SQL feeding interactive Power BI & Tableau KPI dashboards.\n"
            "E-Commerce Funnel & A/B Experimentation Analytics: Analyzed conversion funnels using SQL, Excel, Statistics, and Matplotlib.\n"
            "Skills:\n"
            "SQL, Microsoft Excel, Pivot Tables, VLOOKUP, Power Query, Power BI, DAX, Tableau, Python, Pandas, NumPy, Matplotlib, Seaborn, Statistics, A/B Testing, Hypothesis Testing, Data Cleaning, Data Visualization, Data Analysis, ETL, KPI Reporting, BigQuery, PostgreSQL, Communication\n"
            "Certifications:\n"
            "Google Data Analytics Professional Certificate\n"
            "Microsoft Certified: Power BI Data Analyst Associate (PL-300)"
        ),
    },
    2: {
        "filename": "Sample_AI_ML_Engineer_Resume.pdf",
        "text": (
            "Alex Johnson\n"
            "Email: alex.johnson@example.com | India | github.com/alexjohnson\n"
            "Education:\n"
            "B.Tech in Computer Science from IIT Bombay (8.8 CGPA)\n"
            "Experience:\n"
            "Senior AI/ML Engineer at Tech Corp (3 Years)\n"
            "- Built FastAPI backend microservices, scikit-learn classification pipelines, and PyTorch NLP embeddings.\n"
            "- Containerized ML services with Docker and optimized PostgreSQL vector queries.\n"
            "Projects:\n"
            "RAG LLM Career Assistant: Built semantic search and FastAPI REST APIs with Python, PyTorch, and PostgreSQL.\n"
            "Skills:\n"
            "python, javascript, react, fastapi, postgresql, scikit-learn, pytorch, docker, git, rest apis, nlp, rag, llms\n"
            "Certifications:\n"
            "AWS Certified Solutions Architect"
        ),
    },
    3: {
        "filename": "Sample_FullStack_Developer_Resume.pdf",
        "text": (
            "Sam Smith\n"
            "Email: sam.smith@example.com | USA | github.com/samsmith\n"
            "Education:\n"
            "B.S. in Computer Science (3.9/4.0 GPA)\n"
            "Experience:\n"
            "Full-Stack Web Developer at Software Inc (2 Years)\n"
            "- Built responsive React and Next.js web applications with TypeScript and Tailwind CSS.\n"
            "- Designed Node.js Express REST APIs and MongoDB schemas.\n"
            "Projects:\n"
            "E-Commerce SaaS Platform: Full-stack marketplace using React, Next.js, TypeScript, Node.js, and MongoDB.\n"
            "Skills:\n"
            "javascript, typescript, react, next.js, node.js, express, mongodb, html/css, git, problem solving"
        ),
    },
    4: {
        "filename": "Sample_Data_Engineer_Resume.pdf",
        "text": (
            "Jordan Lee\n"
            "Email: jordan.lee@example.com | India | github.com/jordanlee\n"
            "Education:\n"
            "M.Tech in Data Science (9.2 CGPA)\n"
            "Experience:\n"
            "Data & Pipeline Engineer at DataScale Enterprise (2.5 Years)\n"
            "- Built Python, Pandas, and Apache Spark ETL pipelines processing 2M daily records into Snowflake and PostgreSQL.\n"
            "- Automated dbt transformations and Apache Airflow DAGs on AWS with Docker.\n"
            "Projects:\n"
            "Real-Time Streaming Feature Store: Built ETL pipeline using Python, SQL, Apache Kafka, Redis, and Docker.\n"
            "Skills:\n"
            "python, sql, postgresql, snowflake, dbt, apache airflow, apache spark, pandas, numpy, etl, docker, aws, ci/cd"
        ),
    },
}

SAMPLE_JOBS = {
    1: {
        "title": "Data Analyst / Business Intelligence Analyst",
        "company": "InsightFlow Analytics",
        "text": (
            "We are looking for a detail-oriented Data Analyst to transform raw business data into actionable insights and executive dashboards.\n"
            "Required Skills:\n"
            "- 1+ years of experience with SQL (joins, CTEs, window functions), Microsoft Excel (Pivot Tables, Power Query), and Data Visualization.\n"
            "- Proficiency in Power BI (DAX) or Tableau for building KPI dashboards.\n"
            "- Strong Python (Pandas, NumPy, Matplotlib, Seaborn) skills for Data Cleaning, Exploratory Data Analysis (EDA), and Statistics.\n"
            "- Experience with A/B Testing, Hypothesis Testing, and ETL workflows.\n"
            "Preferred Skills:\n"
            "- Familiarity with Google BigQuery, Snowflake, dbt, Looker, or Google Analytics (GA4).\n"
            "Responsibilities:\n"
            "- Query relational databases and data warehouses to track conversion, retention, and revenue KPIs.\n"
            "- Clean, validate, and model datasets to deliver weekly executive reporting and ad-hoc deep dives.\n"
            "- Partner with product and marketing teams to design A/B experiments and present data storytelling recommendations."
        ),
    },
    2: {
        "title": "Senior AI / ML Backend Engineer",
        "company": "DeepTech AI Systems",
        "text": (
            "We are seeking a Senior AI/ML Backend Engineer to build scalable production generative AI applications.\n"
            "Requirements:\n"
            "- 2+ years of experience in Python, FastAPI, scikit-learn, PyTorch, Docker, Kubernetes, AWS, PostgreSQL, RAG systems, and REST APIs.\n"
            "Preferred Skills:\n"
            "- React, Next.js, Redis, and XGBoost.\n"
            "Responsibilities:\n"
            "- Design and deploy high-throughput FastAPI inference endpoints and vector retrieval pipelines.\n"
            "- Containerize AI services with Docker and monitor model evaluation metrics."
        ),
    },
    3: {
        "title": "Full Stack AI SaaS Engineer",
        "company": "CloudInnovate Inc",
        "text": (
            "Looking for a Full Stack Engineer to lead web product development.\n"
            "Required Skills:\n"
            "- Minimum 2 years experience in JavaScript, TypeScript, React, Next.js, Node.js, Python, PostgreSQL, and REST APIs.\n"
            "Preferred Skills:\n"
            "- Docker, AWS, Tailwind CSS, and Redis.\n"
            "Responsibilities:\n"
            "- Build responsive SaaS dashboards and scalable backend APIs."
        ),
    },
    4: {
        "title": "Data & Analytics Engineer",
        "company": "DataScale Enterprise",
        "text": (
            "Data Engineering & Analytics role focused on ETL pipelines, SQL modeling, and BI readiness.\n"
            "Required Skills:\n"
            "- 2+ years experience in Python, SQL, PostgreSQL, ETL, Data Modeling, Pandas, NumPy, dbt, and Docker.\n"
            "Preferred Skills:\n"
            "- Snowflake, BigQuery, Apache Airflow, AWS, and Power BI.\n"
            "Responsibilities:\n"
            "- Build automated ETL pipelines and dimensional data models powering business intelligence dashboards."
        ),
    },
    5: {
        "title": "Product Data Analyst",
        "company": "MetricPulse SaaS",
        "text": (
            "Seeking a Product Data Analyst to measure user retention, cohort behavior, and feature adoption.\n"
            "Required Skills:\n"
            "- 1+ years in SQL, Python, Pandas, Statistics, A/B Testing, Tableau, Excel, and KPI Reporting.\n"
            "Preferred Skills:\n"
            "- Looker, BigQuery, Google Analytics, and Forecasting.\n"
            "Responsibilities:\n"
            "- Conduct funnel and cohort analyses and partner with product managers on experimentation."
        ),
    },
}


def seed_initial_data():
    db: Session = SessionLocal()
    try:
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

        existing_resume = db.query(Resume).filter(Resume.user_id == user.id).first()
        if not existing_resume:
            item = SAMPLE_RESUMES[1]
            structured = resume_parser.parse_resume_text(item["text"])
            existing_resume = Resume(
                user_id=user.id,
                filename=item["filename"],
                file_path="",
                raw_text=item["text"],
                structured_data=structured,
                parsed_skills=structured.get("skills", []),
            )
            db.add(existing_resume)
            db.commit()
            db.refresh(existing_resume)

        rag_service.index_resume(existing_resume.id, existing_resume.structured_data)

        existing_jobs = db.query(JobDescription).all()
        if not existing_jobs:
            for j_id in sorted(SAMPLE_JOBS.keys()):
                j_item = SAMPLE_JOBS[j_id]
                parsed = job_analyzer.analyze_job_description(
                    title=j_item["title"],
                    description_text=j_item["text"],
                    company=j_item["company"],
                )
                job_row = JobDescription(
                    title=parsed["title"],
                    company=parsed["company"],
                    description_text=j_item["text"],
                    required_skills=parsed["required_skills"],
                    preferred_skills=parsed["preferred_skills"],
                    experience_years=parsed["experience_years"],
                    degree_requirements=parsed["degree_requirements"],
                    structured_data=parsed,
                )
                db.add(job_row)
                db.commit()
                db.refresh(job_row)
                rag_service.index_job(job_row.id, parsed)
        else:
            for j in existing_jobs:
                rag_service.index_job(j.id, j.structured_data)
    finally:
        db.close()
