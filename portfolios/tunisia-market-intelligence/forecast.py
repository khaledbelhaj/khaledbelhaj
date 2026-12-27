"""Prévision trimestrielle jusqu'à 2027T4 par entreprise + MAPE de backtest (4 derniers trimestres)."""
from pathlib import Path
import warnings
import numpy as np
import pandas as pd
from statsmodels.tsa.holtwinters import ExponentialSmoothing

warnings.filterwarnings("ignore")
OUT = Path(__file__).parent / "data" / "processed"
HORIZON_END = pd.Timestamp("2027-10-01")  # 2027T4
TEST = 4


def predict(y, steps):
    """Holt-Winters additif (saison 4) si >= 8 points, sinon régression linéaire."""
    if len(y) >= 8:
        m = ExponentialSmoothing(y, trend="add", seasonal="add", seasonal_periods=4,
                                 initialization_method="estimated").fit()
        return np.asarray(m.forecast(steps)), "Holt-Winters"
    if len(y) >= 2:
        a, b = np.polyfit(np.arange(len(y)), y, 1)
        return a * np.arange(len(y), len(y) + steps) + b, "Régression linéaire"
    return None, "Données insuffisantes"


rev = pd.read_csv(OUT / "fact_revenus.csv", parse_dates=["date"])
fc_rows, metrics = [], []
for eid, g in rev.sort_values("date").groupby("entreprise_id"):
    y = g["ca_dt"].to_numpy(float)
    # Backtest
    mape, _ = np.nan, None
    if len(y) > TEST + 1:
        p, _ = predict(y[:-TEST], TEST)
        if p is not None and (y[-TEST:] != 0).all():
            mape = float(np.mean(np.abs((y[-TEST:] - p) / y[-TEST:])) * 100)
    # Prévision
    dates = pd.date_range(g["date"].max() + pd.offsets.QuarterBegin(startingMonth=1), HORIZON_END, freq="QS")
    p, methode = predict(y, len(dates)) if len(dates) else (None, "Aucun horizon")
    metrics.append((eid, methode, len(y), round(mape, 2) if mape == mape else None))
    if p is not None:
        for d, v in zip(dates, p):
            fc_rows.append((eid, d, f"{d.year}T{d.quarter}", round(max(v, 0), 0), "prévision"))

fc = pd.DataFrame(fc_rows, columns=["entreprise_id", "date", "trimestre", "prevision_dt", "type"])
mt = pd.DataFrame(metrics, columns=["entreprise_id", "methode", "nb_points", "mape_pct"])
fc.to_csv(OUT / "fact_forecast.csv", index=False, date_format="%Y-%m-%d")
mt.to_csv(OUT / "metrics_forecast.csv", index=False)
print(f"fact_forecast    {len(fc):5} lignes")
print(mt.to_string(index=False) if len(mt) else "! Aucune donnée de CA : remplissez revenus.csv puis relancez build_data.py.")
