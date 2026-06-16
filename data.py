import pandas as pd
import os

# ── Load dataset once at startup ──────────────────────────────────────────────
BASE_DIR = os.path.dirname(__file__)
CSV_PATH = os.path.join(BASE_DIR, "dataset.csv")

df = pd.read_csv(CSV_PATH)

# Normalize column names: lowercase, strip spaces, replace spaces with underscores
df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")

# Expected columns (adjust if your CSV uses different names):
#   age, hospital_type_code, hospital_region_code, department,
#   ward_type, admission_type, severity_of_illness, stay (length of stay)

# ── Helpers ───────────────────────────────────────────────────────────────────

def safe_col(name):
    """Return column if it exists, else None."""
    return name if name in df.columns else None


def get_summary():
    """High-level KPI cards."""
    total_patients = len(df)

    avg_stay = None
    stay_col = safe_col("stay") or safe_col("length_of_stay") or safe_col("los")
    if stay_col:
        # 'stay' is sometimes a range string like '11-20'; take midpoint
        def parse_stay(val):
            try:
                if isinstance(val, str) and "-" in val:
                    a, b = val.split("-")
                    return (int(a) + int(b)) / 2
                return float(val)
            except Exception:
                return None

        avg_stay = round(
            df[stay_col].apply(parse_stay).dropna().mean(), 1
        )

    dept_col = safe_col("department")
    top_department = (
        df[dept_col].value_counts().idxmax() if dept_col else "N/A"
    )

    severity_col = safe_col("severity_of_illness")
    most_common_severity = (
        df[severity_col].value_counts().idxmax() if severity_col else "N/A"
    )

    return {
        "total_patients": total_patients,
        "avg_stay_days": avg_stay,
        "top_department": top_department,
        "most_common_severity": most_common_severity,
    }


def get_age_distribution():
    """Patient count bucketed by age group."""
    age_col = safe_col("age") or safe_col("age_group")
    if not age_col:
        return []

    counts = df[age_col].value_counts().sort_index()
    return [{"age_group": str(k), "count": int(v)} for k, v in counts.items()]


def get_admission_trends():
    """Patient counts by admission type."""
    col = safe_col("type_of_admission") or safe_col("admission_type")
    if not col:
        return []

    counts = df[col].value_counts()
    return [{"admission_type": str(k), "count": int(v)} for k, v in counts.items()]


def get_disease_frequency():
    """Top 10 most frequent illnesses / departments."""
    col = safe_col("illness") or safe_col("department") or safe_col("diagnosis")
    if not col:
        return []

    counts = df[col].value_counts().head(10)
    return [{"name": str(k), "count": int(v)} for k, v in counts.items()]


def get_severity_distribution():
    """Breakdown of illness severity levels."""
    col = safe_col("severity_of_illness")
    if not col:
        return []

    counts = df[col].value_counts()
    return [{"severity": str(k), "count": int(v)} for k, v in counts.items()]
