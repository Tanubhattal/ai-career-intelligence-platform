import json
import re
import os
from typing import List, Dict, Set

TAXONOMY_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "..", "data", "skills_taxonomy.json")


class SkillExtractorService:
    def __init__(self, taxonomy_path: str = TAXONOMY_PATH):
        self.taxonomy = []
        self.alias_to_canonical: Dict[str, str] = {}
        self.canonical_to_category: Dict[str, str] = {}
        self.canonical_to_weight: Dict[str, float] = {}
        self.load_taxonomy(taxonomy_path)

    def load_taxonomy(self, path: str):
        if os.path.exists(path):
            with open(path, "r", encoding="utf-8") as f:
                self.taxonomy = json.load(f)
        else:
            self.taxonomy = [
                {"canonical_name": "sql", "category": "Data Analytics & BI", "aliases": ["sql", "mysql"], "importance_weight": 1.0},
                {"canonical_name": "excel", "category": "Data Analytics & BI", "aliases": ["excel", "pivot tables"], "importance_weight": 1.0},
                {"canonical_name": "power bi", "category": "Data Analytics & BI", "aliases": ["power bi", "powerbi"], "importance_weight": 1.0},
                {"canonical_name": "tableau", "category": "Data Analytics & BI", "aliases": ["tableau"], "importance_weight": 1.0},
                {"canonical_name": "python", "category": "Languages", "aliases": ["python", "py"], "importance_weight": 1.0},
                {"canonical_name": "pandas", "category": "Data Engineering", "aliases": ["pandas"], "importance_weight": 1.0},
                {"canonical_name": "fastapi", "category": "Frameworks", "aliases": ["fastapi"], "importance_weight": 1.0},
                {"canonical_name": "react", "category": "Frameworks", "aliases": ["react", "reactjs"], "importance_weight": 1.0},
                {"canonical_name": "scikit-learn", "category": "AI/ML", "aliases": ["scikit-learn", "sklearn", "scikit learn"], "importance_weight": 1.0},
                {"canonical_name": "docker", "category": "Cloud/DevOps", "aliases": ["docker"], "importance_weight": 1.0},
                {"canonical_name": "postgresql", "category": "Databases", "aliases": ["postgresql", "postgres"], "importance_weight": 1.0},
            ]

        self.alias_to_canonical.clear()
        self.canonical_to_category.clear()
        self.canonical_to_weight.clear()

        for item in self.taxonomy:
            canonical = item["canonical_name"].lower()
            category = item.get("category", "General")
            weight = float(item.get("importance_weight", 1.0))
            self.canonical_to_category[canonical] = category
            self.canonical_to_weight[canonical] = weight
            self.alias_to_canonical[canonical] = canonical

            for alias in item.get("aliases", []):
                self.alias_to_canonical[alias.lower()] = canonical

    def normalize_skill(self, skill: str) -> str:
        s_clean = skill.strip().lower()
        return self.alias_to_canonical.get(s_clean, s_clean)

    def extract_skills_from_text(self, text: str) -> List[str]:
        if not text:
            return []

        text_lower = text.lower()
        extracted: Set[str] = set()

        for alias, canonical in self.alias_to_canonical.items():
            # Avoid matching 1-2 char ambiguous tokens like "py" inside normal prose unless exact token
            escaped_alias = re.escape(alias)
            if len(alias) <= 2 and alias.isalpha():
                pattern = r'(?<![a-zA-Z0-9_])' + escaped_alias + r'(?![a-zA-Z0-9_])'
            else:
                pattern = r'(?<![a-zA-Z0-9_])' + escaped_alias + r'(?![a-zA-Z0-9_])'

            if re.search(pattern, text_lower):
                extracted.add(canonical)

        # Special case for standalone uppercase "R" programming language (e.g., "Python, R, SQL")
        if re.search(r'(?<![a-zA-Z0-9_])R(?=\s*[,/&|)])|(?<=Skills:\s)R(?![a-zA-Z])|(?<=,\s)R(?![a-zA-Z])', text):
            extracted.add("r")

        return sorted(list(extracted))

    def categorize_skills(self, skills: List[str]) -> Dict[str, List[str]]:
        categorized: Dict[str, List[str]] = {}
        for skill in skills:
            canonical = self.normalize_skill(skill)
            category = self.canonical_to_category.get(canonical, "Other")
            if category not in categorized:
                categorized[category] = []
            if canonical not in categorized[category]:
                categorized[category].append(canonical)
        return categorized


skill_extractor = SkillExtractorService()
