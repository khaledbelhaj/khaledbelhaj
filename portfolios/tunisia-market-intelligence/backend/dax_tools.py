"""6 outils DAX fixes et paramétrés sur le modèle ouvert dans Power BI Desktop.
Aucun DAX libre : chaque paramètre est validé puis injecté dans un gabarit."""
import math, os, re, socket, sys
from pathlib import Path

ADOMD = os.getenv("ADOMD_PATH", r"C:\Program Files\Microsoft.NET\ADOMD.NET\170")
ENTREPRISES = ["SFBT", "Délice Holding", "Poulina Group Holding", "Land'Or", "Carthage Cement"]


# ---------- Connexion ----------
def _port_ouvert(p):
    with socket.socket() as s:
        s.settimeout(0.3)
        return s.connect_ex(("localhost", p)) == 0


def detect_port():
    """Port local d'Analysis Services de Power BI Desktop (le plus récent qui répond)."""
    if os.getenv("PBI_PORT"):
        return int(os.environ["PBI_PORT"])
    home, local = Path(os.environ["USERPROFILE"]), Path(os.environ["LOCALAPPDATA"])
    files = [*home.glob("Microsoft/Power BI Desktop Store App/AnalysisServicesWorkspaces/*/Data/msmdsrv.port.txt"),
             *local.glob("Microsoft/Power BI Desktop/AnalysisServicesWorkspaces/*/Data/msmdsrv.port.txt")]
    for f in sorted(files, key=lambda f: f.stat().st_mtime, reverse=True):
        p = int(f.read_bytes().decode("utf-16-le", "ignore").strip("\x00\ufeff \r\n"))
        if _port_ouvert(p):
            return p
    raise RuntimeError("Power BI Desktop n'est pas ouvert (aucun port Analysis Services actif). "
                       "Ouvrez pbip/TunisiaMarket.pbip ou définissez PBI_PORT.")


def run_dax(dax):
    sys.path.append(ADOMD)
    import clr  # pythonnet
    clr.AddReference("Microsoft.AnalysisServices.AdomdClient")
    from pyadomd import Pyadomd
    with Pyadomd(f"Provider=MSOLAP;Data Source=localhost:{detect_port()}") as conn:
        with conn.cursor().execute(dax) as cur:
            cols = [re.sub(r"^.*\[|\]$", "", d.name) for d in cur.description]
            rows = [dict(zip(cols, r)) for r in cur.fetchall()]
    clean = lambda v: None if isinstance(v, float) and math.isnan(v) else (round(v, 4) if isinstance(v, float) else v)
    return [{k: clean(v) for k, v in r.items()} for r in rows]


# ---------- Validation des paramètres ----------
def _ent(e):
    m = {x.lower(): x for x in ENTREPRISES}.get(str(e).strip().lower())
    if not m:
        raise ValueError(f"Entreprise inconnue : {e}. Choix : {', '.join(ENTREPRISES)}")
    return '"' + m.replace('"', '""') + '"'


def _an(a):
    a = int(a)
    if not 2021 <= a <= 2027:
        raise ValueError("Année hors période (2021-2027)")
    return a


def _key(v, pat, nom):
    v = str(v).strip().upper()
    if not re.fullmatch(pat, v):
        raise ValueError(f"{nom} invalide : {v}")
    return f'"{v}"'


_tri = lambda v: _key(v, r"20\d\dT[1-4]", "Trimestre (ex. 2024T3)")
_mois = lambda v: _key(v, r"20\d\d-(0[1-9]|1[0-2])", "Mois (ex. 2024-07)")


def _out(dax):
    return {"lignes": run_dax(dax), "dax": dax.strip()}


# ---------- Les 6 outils ----------
def ca_entreprise(entreprise, annee):
    """CA annuel d'une entreprise + variation vs année précédente."""
    e, a = _ent(entreprise), _an(annee)
    return _out(f"""
EVALUATE
VAR f = TREATAS({{{e}}}, Entreprise[entreprise])
VAR ca = CALCULATE([CA total], f, Calendrier[annee] = {a})
VAR p = CALCULATE([CA total], f, Calendrier[annee] = {a - 1})
RETURN ROW("entreprise", {e}, "annee", {a}, "ca_dt", ca, "ca_annee_prec_dt", p,
    "yoy_pct", DIVIDE(ca - p, p) * 100,
    "trimestres_publies", CALCULATE(COUNTROWS(Revenus), f, Calendrier[annee] = {a}))""")


def classement(annee, trimestre=None):
    """Classement des entreprises par CA sur une année (ou un trimestre 1-4)."""
    a = _an(annee)
    fq = ""
    if trimestre not in (None, "", 0):
        q = int(trimestre)
        if q not in (1, 2, 3, 4):
            raise ValueError("Trimestre : 1 à 4")
        fq = f", Calendrier[trimestre_num] = {q}"
    return _out(f"""
EVALUATE
VAR t = CALCULATETABLE(ADDCOLUMNS(VALUES(Entreprise[entreprise]), "ca_dt", [CA total]), Calendrier[annee] = {a}{fq})
VAR u = FILTER(t, NOT ISBLANK([ca_dt]))
RETURN ADDCOLUMNS(u, "rang", RANKX(u, [ca_dt]))
ORDER BY [ca_dt] DESC""")


def evolution(entreprise, debut, fin):
    """Série trimestrielle du CA entre deux trimestres (ex. 2023T1 → 2025T4)."""
    e, d, f = _ent(entreprise), _tri(debut), _tri(fin)
    return _out(f"""
EVALUATE
SUMMARIZECOLUMNS(Calendrier[trimestre],
    TREATAS({{{e}}}, Entreprise[entreprise]),
    FILTER(ALL(Calendrier[trimestre]), Calendrier[trimestre] >= {d} && Calendrier[trimestre] <= {f}),
    "ca_dt", [CA total])
ORDER BY Calendrier[trimestre]""")


def part_marche(annee):
    """Part de chaque entreprise dans le CA total du panel pour une année."""
    a = _an(annee)
    return _out(f"""
EVALUATE
VAR tot = CALCULATE([CA total], Calendrier[annee] = {a})
VAR t = CALCULATETABLE(ADDCOLUMNS(VALUES(Entreprise[entreprise]), "ca_dt", [CA total],
            "trimestres_publies", CALCULATE(COUNTROWS(Revenus))), Calendrier[annee] = {a})
RETURN ADDCOLUMNS(FILTER(t, NOT ISBLANK([ca_dt])), "part_pct", DIVIDE([ca_dt], tot) * 100)
ORDER BY [ca_dt] DESC""")


def prevision_2027(entreprise):
    """Prévision 2027, CA 2025 réel et MAPE du backtest."""
    e = _ent(entreprise)
    return _out(f"""
EVALUATE
VAR f = TREATAS({{{e}}}, Entreprise[entreprise])
RETURN ROW("entreprise", {e},
    "prevision_2027_dt", CALCULATE([Prévision 2027], f),
    "ca_2025_dt", CALCULATE([CA 2025], f),
    "croissance_prevue_pct", CALCULATE([Croissance prévue 2027 %], f) * 100,
    "mape_pct", CALCULATE(AVERAGE(MetriquesPrevision[mape_pct]), f),
    "methode", CALCULATE(MAX(MetriquesPrevision[methode]), f),
    "trimestres_historique", CALCULATE(MAX(MetriquesPrevision[nb_points]), f))""")


def tendance_recherche(entreprise, mois_debut, mois_fin):
    """Intérêt Google Trends Tunisie (0-100) par mois."""
    e, d, f = _ent(entreprise), _mois(mois_debut), _mois(mois_fin)
    return _out(f"""
EVALUATE
SUMMARIZECOLUMNS(Calendrier[mois_label],
    TREATAS({{{e}}}, Entreprise[entreprise]),
    FILTER(ALL(Calendrier[mois_label]), Calendrier[mois_label] >= {d} && Calendrier[mois_label] <= {f}),
    "interet_0_100", [Intérêt Trends moyen])
ORDER BY Calendrier[mois_label]""")


TOOLS = {f.__name__: f for f in (ca_entreprise, classement, evolution, part_marche, prevision_2027, tendance_recherche)}

if __name__ == "__main__":  # python -m backend.dax_tools : test rapide des 6 outils
    import json
    tests = [("ca_entreprise", ["SFBT", 2025]), ("classement", [2025]), ("evolution", ["Délice Holding", "2025T1", "2026T2"]),
             ("part_marche", [2025]), ("prevision_2027", ["Land'Or"]), ("tendance_recherche", ["SFBT", "2025-01", "2025-06"])]
    for name, args in tests:
        r = TOOLS[name](*args)
        print(f"\n== {name}{tuple(args)} -> {len(r['lignes'])} ligne(s)")
        print(json.dumps(r["lignes"][:6], ensure_ascii=False, default=str))
