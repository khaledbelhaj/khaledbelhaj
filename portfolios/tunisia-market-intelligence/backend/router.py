"""Routeur sans IA : questions fréquentes (FR/AR) → outil DAX direct + réponse à gabarit."""
import re
from backend import dax_tools as T
from backend.scope import is_arabic

ALIAS = {"sfbt": "SFBT", "délice": "Délice Holding", "delice": "Délice Holding", "ديليس": "Délice Holding",
         "poulina": "Poulina Group Holding", "بولينا": "Poulina Group Holding", "land'or": "Land'Or", "landor": "Land'Or",
         "لاندور": "Land'Or", "carthage": "Carthage Cement", "قرطاج": "Carthage Cement"}
ANNEE_DEFAUT = 2025  # dernière année complète publiée

INTENTS = [  # (outil, mots-clés) — testés dans l'ordre
    ("prevision_2027", ["prévision", "prevision", "2027", "توقع", "التوقعات"]),
    ("part_marche", ["part de marché", "parts de marché", "part du marché", "حصة", "حصص"]),
    ("classement", ["classement", "classe", "rang", "leader", "الترتيب", "ترتيب", "الأولى"]),
    ("evolution", ["évolution", "evolution", "série", "تطور"]),
    ("ca_entreprise", ["chiffre d'affaires", "ca ", "revenu", "ventes", "رقم المعاملات", "المبيعات", "الإيرادات"]),
]


def entites(q):
    ql = q.lower()
    ent = next((v for k, v in ALIAS.items() if k in ql), None)
    annees = [int(a) for a in re.findall(r"\b(202[1-7])\b", q)]
    tris = re.findall(r"\b(202[1-7])\s*[tTqQ]\s*([1-4])\b", q)
    trimestres = [f"{a}T{t}" for a, t in tris]
    tq = re.search(r"\b(?:t|q|trimestre\s*)([1-4])\b", ql)
    return ent, annees, trimestres, (int(tq.group(1)) if tq and not tris else None)


def match(question):
    """Renvoie (outil, args) si le routeur sait répondre seul, sinon None."""
    q = " " + question.lower() + " "
    ent, annees, tris, tq = entites(question)
    for outil, mots in INTENTS:
        if not any(m in q for m in mots):
            continue
        if outil == "prevision_2027" and ent:
            return outil, [ent]
        if outil == "part_marche":
            return outil, [annees[0] if annees else ANNEE_DEFAUT]
        if outil == "classement" and not ent:
            return outil, [annees[0] if annees else ANNEE_DEFAUT, tq]
        if outil == "evolution" and ent and len(tris) == 2:
            return outil, [ent, *sorted(tris)]
        if outil == "ca_entreprise" and ent:
            return outil, [ent, annees[0] if annees else ANNEE_DEFAUT]
    return None


def md(v):  # montant DT → "1 509,7 M DT"
    return f"{v / 1e6:,.1f}".replace(",", " ").replace(".", ",") + " M DT"


def pct(v):
    return f"{v:+.1f}".replace(".", ",") + " %"


def repondre(outil, args, lignes, question):
    ar = is_arabic(question)
    if not lignes or all(v is None for r in lignes for k, v in r.items() if k not in ("entreprise", "annee")):
        return "لا توجد بيانات منشورة لهذه الفترة." if ar else "Aucune donnée publiée pour cette période dans le modèle."
    if outil == "classement":
        top = " ; ".join(f"{r['rang']}. {r['entreprise']} ({md(r['ca_dt'])})" for r in lignes)
        per = f"{args[0]}" + (f"T{args[1]}" if args[1] else "")
        manq = [e for e in T.ENTREPRISES if e not in {r["entreprise"] for r in lignes}]
        note = (f" (غير منشور: {', '.join(manq)})" if ar else f" (non publié : {', '.join(manq)})") if manq else ""
        return f"ترتيب الشركات حسب رقم المعاملات {per}: {top}{note}" if ar else f"Classement par CA {per} : {top}{note}."
    if outil == "part_marche":
        parts = " ; ".join(f"{r['entreprise']} {r['part_pct']:.1f} %".replace(".", ",") for r in lignes)
        return f"الحصص من رقم معاملات العينة {args[0]}: {parts}" if ar else f"Parts du CA du panel en {args[0]} : {parts}."
    if outil == "ca_entreprise":
        r = lignes[0]
        yoy = f" ({pct(r['yoy_pct'])} vs {r['annee'] - 1})" if r.get("yoy_pct") is not None else ""
        nb = f", {r['trimestres_publies']} trimestres publiés"
        return (f"رقم معاملات {r['entreprise']} في {r['annee']}: {md(r['ca_dt'])}{yoy}" if ar
                else f"CA de {r['entreprise']} en {r['annee']} : {md(r['ca_dt'])}{yoy}{nb}.")
    if outil == "prevision_2027":
        r = lignes[0]
        g = f" ({pct(r['croissance_prevue_pct'])} vs 2025)" if r.get("croissance_prevue_pct") is not None else ""
        m = f"{r['mape_pct']:.2f}".replace(".", ",") if r.get("mape_pct") is not None else "n.d."
        return (f"توقع 2027 لـ {r['entreprise']}: {md(r['prevision_2027_dt'])}{g}، الخطأ MAPE {m} %" if ar
                else f"Prévision 2027 pour {r['entreprise']} : {md(r['prevision_2027_dt'])}{g}, MAPE du backtest {m} % ({r['methode']}).")
    if outil == "evolution":
        s = " ; ".join(f"{r['trimestre']} {md(r['ca_dt'])}" for r in lignes)
        return f"تطور رقم معاملات {args[0]}: {s}" if ar else f"Évolution du CA de {args[0]} : {s}."


def run(question):
    m = match(question)
    if not m:
        return None
    outil, args = m
    res = T.TOOLS[outil](*args)
    return {"reponse": repondre(outil, args, res["lignes"], question), "outil": outil, "args": args, **res}
