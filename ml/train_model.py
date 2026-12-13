import os
import json
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
import joblib

def generate_synthetic_dataset(num_samples: int = 1000):
    np.random.seed(42)
    
    # 1. skill_overlap_ratio
    skill_overlap = np.random.uniform(0.1, 1.0, num_samples)
    # 2. required_skill_coverage
    req_coverage = np.random.uniform(0.1, 1.0, num_samples)
    # 3. preferred_skill_coverage
    pref_coverage = np.random.uniform(0.0, 1.0, num_samples)
    # 4. experience_similarity
    exp_sim = np.random.uniform(0.3, 1.0, num_samples)
    # 5. education_match
    edu_match = np.random.choice([0.5, 0.8, 1.0], num_samples)
    # 6. project_relevance
    proj_rel = np.random.uniform(0.2, 1.0, num_samples)
    # 7. keyword_density
    kw_density = np.random.uniform(0.2, 1.0, num_samples)
    # 8. semantic_similarity
    sem_sim = np.random.uniform(0.3, 1.0, num_samples)
    # 9. years_of_experience_delta
    exp_delta = np.random.uniform(-3.0, 5.0, num_samples)
    # 10. certification_relevance
    cert_rel = np.random.uniform(0.0, 1.0, num_samples)

    X = np.column_stack([
        skill_overlap, req_coverage, pref_coverage, exp_sim,
        edu_match, proj_rel, kw_density, sem_sim, exp_delta, cert_rel
    ])

    # Ground truth rule: candidate matches if weighted composite feature index > threshold
    composite_index = (
        0.30 * req_coverage +
        0.20 * skill_overlap +
        0.20 * sem_sim +
        0.15 * exp_sim +
        0.10 * proj_rel +
        0.05 * edu_match
    )
    # Binary label: 1 if suitable candidate, 0 otherwise
    y = (composite_index > 0.55).astype(int)

    return X, y

def train_and_evaluate():
    print("Generating synthetic dataset for Career Match ML Model...")
    X, y = generate_synthetic_dataset(num_samples=1200)

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print("Training RandomForestClassifier model...")
    model = RandomForestClassifier(n_estimators=100, max_depth=6, random_state=42)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    y_prob = model.predict_proba(X_test)[:, 1]

    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred)
    rec = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_prob)

    metrics = {
        "model_name": "RandomForestClassifier",
        "accuracy": round(float(acc), 4),
        "precision": round(float(prec), 4),
        "recall": round(float(rec), 4),
        "f1_score": round(float(f1), 4),
        "roc_auc": round(float(roc_auc), 4),
        "total_samples": len(y_test)
    }

    print("\n--- ML Model Evaluation Metrics ---")
    print(json.dumps(metrics, indent=2))

    # Save model artifact
    models_dir = os.path.join(os.path.dirname(__file__), "models")
    os.makedirs(models_dir, exist_ok=True)
    model_path = os.path.join(models_dir, "career_match_model.joblib")
    metrics_path = os.path.join(models_dir, "model_metrics.json")

    joblib.dump(model, model_path)
    with open(metrics_path, "w") as f:
        json.dump(metrics, f, indent=2)

    print(f"\nModel artifact successfully saved to: {model_path}")
    return metrics

if __name__ == "__main__":
    train_and_evaluate()
