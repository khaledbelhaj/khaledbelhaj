"""Write a synthetic quarterly revenue table so that forecast.py runs without any real company data."""
import csv
import math
import random
from pathlib import Path

OUT = Path(__file__).parent / "data" / "processed" / "fact_revenus.csv"
OUT.parent.mkdir(parents=True, exist_ok=True)
random.seed(2027)
SEASON = [0.90, 1.02, 1.15, 0.93]
with open(OUT, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["entreprise_id", "date", "trimestre", "ca_dt", "source"])
    for company, (base, growth) in enumerate([(120e6, 0.018), (300e6, 0.010), (45e6, 0.025)], start=1):
        for i in range(22):  # 2021 Q1 to 2026 Q2
            year, quarter = 2021 + i // 4, i % 4
            value = base * math.pow(1 + growth, i) * SEASON[quarter] * random.uniform(0.98, 1.02)
            w.writerow([company, f"{year}-{quarter * 3 + 1:02d}-01", f"{year}T{quarter + 1}", round(value), "synthetic"])
print(f"{OUT.name}: 66 synthetic rows for 3 fictional companies")
