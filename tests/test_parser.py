from app.services.skill_extractor import skill_extractor
from app.services.resume_parser import resume_parser


def test_skill_normalization():
    assert skill_extractor.normalize_skill("sklearn") == "scikit-learn"
    assert skill_extractor.normalize_skill("Scikit Learn") == "scikit-learn"
    assert skill_extractor.normalize_skill("reactjs") == "react"
    assert skill_extractor.normalize_skill("k8s") == "kubernetes"
    assert skill_extractor.normalize_skill("powerbi") == "power bi"
    assert skill_extractor.normalize_skill("pivot tables") == "excel"


def test_skill_extraction_data_analyst_and_ai():
    text = (
        "Data Analyst experienced in SQL, Power BI, DAX, Power Query, Tableau, "
        "Microsoft Excel, Python, Pandas, NumPy, Statistics, A/B Testing, ETL, and Scikit-Learn."
    )
    skills = skill_extractor.extract_skills_from_text(text)
    for expected in ["sql", "power bi", "dax", "power query", "tableau", "excel", "python", "pandas", "statistics", "a/b testing", "etl", "scikit-learn"]:
        assert expected in skills, f"Expected {expected} in {skills}"


def test_resume_parser_structure():
    sample_text = """
    Tanu Bhattal
    analyst@example.com
    Education:
    B.Tech in Computer Science (8.9 CGPA)
    Experience:
    Data Analyst at InsightPulse Analytics (2 Years)
    ● Built SQL queries, Power BI dashboards, and Excel reports.
    ▪ Collaborated with senior data analysts on cohort metrics.
    Projects:
    Customer Churn Dashboard: Analyzed churn using Python, Pandas, SQL, and Tableau.
    Skills:
    SQL, Power BI, Tableau, Excel, Python, Pandas, Statistics, Jupyter, Agile
    """
    parsed = resume_parser.parse_resume_text(sample_text)
    assert parsed["personal_info"]["email"] == "analyst@example.com"
    assert "sql" in parsed["skills"]
    assert "power bi" in parsed["skills"]
    assert "jupyter" in parsed["skills"]
    assert "Data Analytics & BI" in parsed["categorized_skills"]
    assert len(parsed["experience"]) == 1
    assert len(parsed["experience"][0]["highlights"]) == 2
    assert len(parsed["education"]) >= 1
    assert len(parsed["projects"]) >= 1


if __name__ == "__main__":
    test_skill_normalization()
    test_skill_extraction_data_analyst_and_ai()
    test_resume_parser_structure()
    print("All parser tests PASSED!")
