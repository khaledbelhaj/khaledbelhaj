"""Lit data/raw/*.csv, nettoie, écrit les tables en étoile dans data/processed/."""
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).parent
RAW, OUT = ROOT / "data" / "raw", ROOT / "data" / "processed"
OUT.mkdir(parents=True, exist_ok=True)

ENTREPRISES = pd.DataFrame([
    (1, "SFBT", "SFBT", "Boissons"),
    (2, "Délice Holding", "DH", "Produits laitiers"),
    (3, "Poulina Group Holding", "PGH", "Holding diversifié"),
    (4, "Land'Or", "LANDOR", "Agroalimentaire"),
    (5, "Carthage Cement", "CC", "Matériaux de construction"),
], columns=["entreprise_id", "entreprise", "ticker", "secteur"])
ALIAS = {e.lower(): e for e in ENTREPRISES.entreprise}


def read(name):
    df = pd.read_csv(RAW / name, encoding="utf-8-sig", dtype=str)
    df.columns = df.columns.str.strip()
    df = df.apply(lambda s: s.str.strip())
    return df[df["statut"].str.upper() != "EXEMPLE"]


def num(s):
    return pd.to_numeric(s.str.replace(" ", "").str.replace(" ", "").str.replace(",", "."), errors="coerce")


def add_ids(df):
    df["entreprise"] = df["entreprise"].str.lower().map(ALIAS)
    return df.dropna(subset=["entreprise"]).merge(ENTREPRISES[["entreprise_id", "entreprise"]])


def quarter_date(q):  # "2021T1" -> 2021-01-01
    y, t = q.str.upper().str.extract(r"(\d{4})\s*[TQ](\d)").astype(float).T.values
    return pd.to_datetime(dict(year=y, month=(t - 1) * 3 + 1, day=1), errors="coerce")


# Revenus
rev = add_ids(read("revenus.csv"))
rev["ca_dt"] = num(rev["ca_dt"])
rev["date"] = quarter_date(rev["trimestre"])
rev = rev.dropna(subset=["ca_dt", "date"])
rev["trimestre"] = rev["date"].dt.year.astype(str) + "T" + rev["date"].dt.quarter.astype(str)
fact_rev = rev[["entreprise_id", "date", "trimestre", "ca_dt", "source"]].sort_values(["entreprise_id", "date"])

# Trends
tr = add_ids(read("trends.csv"))
tr["interet"] = num(tr["interet_0_100"])
tr["date"] = pd.to_datetime(tr["mois"] + "-01", errors="coerce")
fact_tr = tr.dropna(subset=["interet", "date"])[["entreprise_id", "date", "marque", "interet"]]

# Gouvernorats (gardés même vides : la liste est réelle)
gv = read("gouvernorats.csv")
gv["population"] = num(gv["population"])
gv["part_urbaine_pct"] = num(gv["part_urbaine_pct"])
dim_gv = gv[["gouvernorat", "population", "part_urbaine_pct", "source"]].reset_index(drop=True)
dim_gv.insert(0, "gouvernorat_id", dim_gv.index + 1)

# Dimension Date mensuelle 2021-01 -> 2027-12 (inclut l'horizon de prévision)
d = pd.DataFrame({"date": pd.date_range("2021-01-01", "2027-12-01", freq="MS")})
d["annee"], d["mois"], d["trimestre_num"] = d.date.dt.year, d.date.dt.month, d.date.dt.quarter
d["trimestre"] = d.annee.astype(str) + "T" + d.trimestre_num.astype(str)
d["mois_label"] = d.date.dt.strftime("%Y-%m")

tables = {"dim_entreprise": ENTREPRISES, "dim_date": d, "dim_gouvernorat": dim_gv,
          "fact_revenus": fact_rev, "fact_trends": fact_tr}
for name, df in tables.items():
    df.to_csv(OUT / f"{name}.csv", index=False, encoding="utf-8", date_format="%Y-%m-%d")
    print(f"{name:16} {len(df):5} lignes | valeurs manquantes : {int(df.isna().sum().sum())}")

if fact_rev.empty:
    print("\n! fact_revenus est vide : remplissez ca_dt dans data/raw/revenus.csv.")
else:
    print("\nTrimestres renseignés par entreprise :")
    print(fact_rev.merge(ENTREPRISES).groupby("entreprise").size().to_string())

# Notes du panneau de droite (texte libre, gardé même « à compléter »)
notes = read("notes.csv").dropna(subset=["titre"])
notes["ordre"] = pd.to_numeric(notes["ordre"], errors="coerce").fillna(0).astype(int)
notes[["page", "ordre", "titre", "texte"]].sort_values(["page", "ordre"]).to_csv(OUT / "notes.csv", index=False)
print(f"notes            {len(notes):5} lignes")
