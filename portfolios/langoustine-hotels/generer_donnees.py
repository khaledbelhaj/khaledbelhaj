"""Génère le jeu de données 100 % fictif du groupe « Langoustine Hotels ».

Usage : python generer_donnees.py
Écrit les CSV (UTF-8, séparateur virgule, point décimal) dans ./data.
Le résultat est reproductible : même graine, mêmes fichiers.
Aucune dépendance hors bibliothèque standard.
"""
import csv
import random
import sys
from calendar import monthrange
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path

GRAINE = 20261231
SORTIE = Path(__file__).resolve().parent / "data"
DATE_ARRETE = date(2026, 12, 31)  # date de situation des créances
ANNEES = (2024, 2025, 2026)
DOSSIERS_PARTENAIRES_CIBLE = 5_424  # + 576 lots de vente directe = 6 000

# Hôtel, code, ordre, région, type, étoiles, chambres, tarif HT de base (DT par chambre et par nuit)
HOTELS = [
    ("Hammamet", "HAM", 1, "Cap Bon", "Balnéaire & thalasso", 5, 320, 300),
    ("Sousse", "SOU", 2, "Sahel", "Balnéaire", 4, 380, 205),
    ("Monastir", "MON", 3, "Sahel", "Balnéaire", 4, 300, 192),
    ("Mahdia", "MAH", 4, "Sahel", "Balnéaire", 4, 260, 184),
    ("Djerba", "DJE", 5, "Sud-Est", "Balnéaire & thalasso", 5, 350, 285),
    ("Gammarth", "GAM", 6, "Grand Tunis", "Resort & congrès", 5, 220, 325),
    ("Tunis", "TUN", 7, "Grand Tunis", "Affaires", 4, 140, 228),
    ("Tozeur", "TOZ", 8, "Djérid", "Saharien", 4, 120, 188),
]

# Taux d'occupation de référence par mois (janvier à décembre)
SAISON = {
    "Balnéaire": [.24, .27, .36, .50, .61, .77, .91, .94, .76, .56, .33, .32],
    "Balnéaire & thalasso": [.33, .36, .45, .56, .65, .79, .92, .95, .79, .62, .41, .40],
    "Resort & congrès": [.42, .45, .52, .60, .67, .73, .83, .87, .75, .68, .53, .50],
    "Affaires": [.58, .62, .66, .68, .69, .64, .55, .48, .68, .72, .70, .59],
    "Saharien": [.60, .64, .70, .63, .42, .27, .22, .24, .38, .60, .70, .80],
}
CROISSANCE = {2024: .93, 2025: .98, 2026: 1.02}
PERFORMANCE_2026 = {"Djerba": 1.04, "Mahdia": .90, "Tozeur": 1.05, "Gammarth": 1.03, "Monastir": .97}
RAMADAN = {  # du premier au dernier jour, dates usuelles en Tunisie à un jour près
    2024: (date(2024, 3, 12), date(2024, 4, 9)),
    2025: (date(2025, 3, 2), date(2025, 3, 30)),
    2026: (date(2026, 2, 19), date(2026, 3, 19)),
}
EFFET_RAMADAN = {"Balnéaire": -.24, "Balnéaire & thalasso": -.20, "Resort & congrès": -.26,
                 "Affaires": -.22, "Saharien": -.18}
# Vacances scolaires (hiver, printemps) et fêtes de fin d'année : léger surcroît de demande locale
VACANCES = {3: .03, 12: .05}

# Partenaire, segment, canal, marché, commission, coefficient tarif, risque, poids
PARTENAIRES = [
    ("Kornfeldt Reisen", "TO & Agences", "Tour-opérateur", "Allemagne", 0, .84, .6, 17),
    ("Brisemar Voyages", "TO & Agences", "Tour-opérateur", "France", 0, .86, 1.0, 19),
    ("Albemoor Holidays", "TO & Agences", "Tour-opérateur", "Royaume-Uni", 0, .85, .8, 14),
    ("Wislana Travel", "TO & Agences", "Tour-opérateur", "Pologne", 0, .81, 1.3, 11),
    ("Moravka Tours", "TO & Agences", "Tour-opérateur", "Tchéquie", 0, .80, 1.9, 8),
    ("Soleanza Viaggi", "TO & Agences", "Tour-opérateur", "Italie", 0, .85, 1.5, 7),
    ("Staylune", "TO & Agences", "OTA", "International", .18, 1.07, .25, 11),
    ("Rivabook", "TO & Agences", "OTA", "International", .15, 1.05, .3, 7),
    ("Carthalys Voyages", "TO & Agences", "Agence", "Tunisie", .10, .97, 1.7, 9),
    ("Medinova Congrès", "TO & Agences", "Agence", "Tunisie", .08, 1.02, 1.2, 5),
    ("Site web & centrale", "Direct", "Direct", "Tunisie", 0, 1.10, .15, 0),
    ("Réception & entreprises", "Direct", "Direct", "Tunisie", 0, 1.12, .45, 0),
]
MARCHES_INTERNATIONAUX = ["France", "Allemagne", "Algérie", "Libye", "Italie", "Belgique"]
PART_DIRECTE = {"Balnéaire": .20, "Balnéaire & thalasso": .24, "Resort & congrès": .34,
                "Affaires": .52, "Saharien": .22}
PENSIONS = {
    "Balnéaire": [("All inclusive", 62), ("Demi-pension", 25), ("Petit-déjeuner", 8), ("Pension complète", 5)],
    "Balnéaire & thalasso": [("All inclusive", 45), ("Demi-pension", 36), ("Petit-déjeuner", 12), ("Pension complète", 7)],
    "Resort & congrès": [("Petit-déjeuner", 45), ("Demi-pension", 38), ("Pension complète", 17)],
    "Affaires": [("Petit-déjeuner", 78), ("Demi-pension", 18), ("Pension complète", 4)],
    "Saharien": [("Demi-pension", 58), ("Petit-déjeuner", 24), ("Pension complète", 18)],
}
RISQUE_HOTEL = {"Hammamet": .8, "Sousse": 1.15, "Monastir": 1.0, "Mahdia": 1.5,
                "Djerba": .85, "Gammarth": .7, "Tunis": .6, "Tozeur": 1.2}

# Échéancier contractuel : part du montant et décalage en jours par rapport à l'arrivée
ECHEANCES = [("P1", .20, -60), ("P2", .15, -30), ("P3", .15, 0), ("P4", .15, 30),
             ("P5", .15, 60), ("P6", .10, 90), ("P7", .10, 120)]
RISQUE_ECHEANCE = [.006, .012, .028, .055, .085, .125, .17]


def tirage(rng, couples):
    valeurs, poids = zip(*couples)
    return rng.choices(valeurs, poids)[0]


def jours_ramadan(annee, mois):
    debut, fin = RAMADAN[annee]
    return sum(debut <= date(annee, mois, j) <= fin for j in range(1, monthrange(annee, mois)[1] + 1))


def repartir(montant, parts):
    """Répartit un montant entier sans perdre un dinar : le reliquat va à la dernière part."""
    lignes = [round(montant * p) for p in parts[:-1]]
    return lignes + [montant - sum(lignes)]


def generer():
    rng = random.Random(GRAINE)
    infos = {p[0]: p for p in PARTENAIRES}
    partenaires_to = [p for p in PARTENAIRES if p[1] != "Direct"]

    # 1. Occupation cible par hôtel et par mois
    cibles = []
    for hotel, code, _, _, typ, _, chambres, tarif in HOTELS:
        for annee in ANNEES:
            for mois in range(1, 13):
                nb_jours = monthrange(annee, mois)[1]
                taux = SAISON[typ][mois - 1] * CROISSANCE[annee]
                taux *= 1 + EFFET_RAMADAN[typ] * jours_ramadan(annee, mois) / nb_jours
                taux *= 1 + VACANCES.get(mois, 0)
                budget = min(.96, taux * 1.02 * rng.uniform(.985, 1.03))
                if annee == 2026:
                    taux *= PERFORMANCE_2026.get(hotel, 1)
                reel = min(.97, taux * rng.uniform(.955, 1.04))
                dispo = chambres * nb_jours
                saison_prix = .80 + .42 * SAISON[typ][mois - 1]
                prix = tarif * saison_prix * {2024: 1, 2025: 1.055, 2026: 1.115}[annee]
                cibles.append(dict(hotel=hotel, code=code, typ=typ, annee=annee, mois=mois, chambres=chambres,
                                   jours=nb_jours, dispo=dispo, nuitees=round(dispo * reel), prix=prix,
                                   budget_nuitees=round(dispo * budget),
                                   budget_ca=round(dispo * budget * prix * .955)))

    # 2. Dossiers partenaires : leur nombre suit le volume de nuitées de chaque hôtel-mois
    total = sum(c["nuitees"] for c in cibles)
    bruts = [c["nuitees"] / total * DOSSIERS_PARTENAIRES_CIBLE for c in cibles]
    nombres = [int(b) for b in bruts]
    for i in sorted(range(len(bruts)), key=lambda i: nombres[i] - bruts[i])[:DOSSIERS_PARTENAIRES_CIBLE - sum(nombres)]:
        nombres[i] += 1

    dossiers, echeances = [], []
    compteur = defaultdict(int)

    def ajouter(c, partenaire, arrivee, chambres, nuits, nuitees, contractuel, marche, pension):
        _, _, _, _, _, coef, risque, _ = infos[partenaire]
        compteur[c["code"], c["annee"]] += 1
        cle = f"LH-{c['code']}-{c['annee'] % 100}-{compteur[c['code'], c['annee']]:04d}"
        montant = round(nuitees * c["prix"] * coef * rng.uniform(.96, 1.04))
        dossiers.append([cle, c["hotel"], partenaire, arrivee.isoformat(), marche, pension,
                         chambres, nuits, contractuel, nuitees, montant])
        fragilite = rng.gammavariate(1.6, 1 / 1.6)  # certains dossiers concentrent les retards
        for (p, _, decalage), m, r in zip(ECHEANCES, repartir(montant, [e[1] for e in ECHEANCES]), RISQUE_ECHEANCE):
            echeance = arrivee + timedelta(days=decalage)
            anciennete = (DATE_ARRETE - echeance).days
            if anciennete < 0:
                statut = "NON ÉCHUE"
            else:
                proba = r * risque * RISQUE_HOTEL[c["hotel"]] * fragilite
                # les créances anciennes finissent en grande partie par être recouvrées
                proba *= 2.2 if anciennete < 45 else 1.25 if anciennete < 180 else .75 if anciennete < 420 else .45
                statut = "ÉCHUE IMPAYÉE" if rng.random() < min(.8, proba) else "PAYÉE"
            echeances.append([cle, p, statut, echeance.isoformat(), m])

    for c, n in zip(cibles, nombres):
        reste_to = round(c["nuitees"] * (1 - PART_DIRECTE[c["typ"]] * rng.uniform(.92, 1.08)))
        poids = [rng.lognormvariate(0, .45) for _ in range(n)]
        vendu = 0
        for w in poids:
            part = infos[tirage(rng, [(p[0], p[7] * (2.2 if c["typ"] == "Affaires" and p[2] == "Agence" else 1)) for p in partenaires_to])]
            nuits = rng.choice((2, 3, 4, 5) if c["typ"] in ("Affaires", "Saharien") else (5, 7, 7, 7, 10, 14))
            chambres = max(1, round(reste_to * w / sum(poids) / nuits))
            nuitees = chambres * nuits
            vendu += nuitees
            taux_conso = min(1, max(.45, rng.gauss(.88 - .035 * part[6], .07)))
            contractuel = max(nuitees, round(nuitees / taux_conso))
            # le séjour se termine dans le mois d'arrivée : une nuitée compte pour un seul mois
            arrivee = date(c["annee"], c["mois"], rng.randint(1, c["jours"] - nuits + 1))
            marche = rng.choice(MARCHES_INTERNATIONAUX) if part[3] == "International" else part[3]
            ajouter(c, part[0], arrivee, chambres, nuits, nuitees, contractuel, marche, tirage(rng, PENSIONS[c["typ"]]))
        direct = c["nuitees"] - vendu
        assert direct > 0, f"Vente directe négative : {c}"
        web = round(direct * rng.uniform(.52, .66))
        for partenaire, nuitees in (("Site web & centrale", web), ("Réception & entreprises", direct - web)):
            ajouter(c, partenaire, date(c["annee"], c["mois"], 1), "", "", nuitees,
                    round(nuitees / rng.uniform(.93, .985)), "Tunisie", tirage(rng, PENSIONS[c["typ"]]))

    # 3. Exploitation mensuelle : agrégat des dossiers, donc réconciliée par construction
    agregats = defaultdict(lambda: [0, 0, 0.0])
    for d in dossiers:
        p = infos[d[2]]
        a = agregats[d[3][:8] + "01", d[1], p[2]]
        a[0] += d[9]
        a[1] += d[10]
        a[2] += d[10] * p[4]

    tables = {
        "dim_hotel": (["Hôtel", "Ordre", "Région", "Type", "Étoiles", "Chambres"],
                      [[h[0], h[2], h[3], h[4], h[5], h[6]] for h in HOTELS]),
        "dim_partenaire": (["Partenaire", "Segment", "Canal", "Marché", "Taux commission"], [list(p[:5]) for p in PARTENAIRES]),
        "dim_echeance": (["Échéance", "Ordre"], [[e[0], i] for i, e in enumerate(ECHEANCES, 1)]),
        "dim_dossier": (["Clé dossier", "Hôtel", "Partenaire", "Date arrivée", "Marché client", "Pension",
                         "Chambres réservées", "Nuits", "Nuitées contractualisées", "Nuitées consommées", "Montant contrat"], dossiers),
        "fact_echeances": (["Clé dossier", "Échéance", "Statut", "Date échéance", "Montant"], echeances),
        "fact_exploitation": (["Mois", "Hôtel", "Canal", "Nuitées vendues", "Chiffre d'affaires", "Commissions"],
                              [[*k, v[0], v[1], round(v[2])] for k, v in sorted(agregats.items())]),
        "fact_capacite_budget": (["Mois", "Hôtel", "Nuitées disponibles", "Budget nuitées", "Budget chiffre d'affaires"],
                                 [[f"{c['annee']}-{c['mois']:02d}-01", c["hotel"], c["dispo"], c["budget_nuitees"], c["budget_ca"]] for c in cibles]),
    }
    return tables


def controler(tables):
    """Contrôles d'intégrité. Renvoie la liste (libellé, réussite, détail)."""
    t = {n: [dict(zip(e, l)) for l in lignes] for n, (e, lignes) in tables.items()}
    ctrl = []

    def ok(libelle, condition, detail=""):
        ctrl.append((libelle, bool(condition), detail))

    for table, cle in (("dim_hotel", "Hôtel"), ("dim_partenaire", "Partenaire"), ("dim_echeance", "Échéance"), ("dim_dossier", "Clé dossier")):
        v = [l[cle] for l in t[table]]
        ok(f"Clé unique et non vide : {table}[{cle}]", len(v) == len(set(v)) and all(v), f"{len(v)} valeurs")
    for fait, cle, dim in (("fact_echeances", "Clé dossier", "dim_dossier"), ("fact_echeances", "Échéance", "dim_echeance"),
                           ("dim_dossier", "Hôtel", "dim_hotel"), ("dim_dossier", "Partenaire", "dim_partenaire"),
                           ("fact_exploitation", "Hôtel", "dim_hotel"), ("fact_capacite_budget", "Hôtel", "dim_hotel")):
        orphelins = {l[cle] for l in t[fait]} - {l[cle] for l in t[dim]}
        ok(f"Aucun orphelin : {fait}[{cle}] vers {dim}", not orphelins, f"{len(orphelins)} orphelin")
    vendues = defaultdict(int)
    for l in t["fact_exploitation"]:
        vendues[l["Mois"], l["Hôtel"]] += l["Nuitées vendues"]
    taux = [vendues[l["Mois"], l["Hôtel"]] / l["Nuitées disponibles"] for l in t["fact_capacite_budget"]]
    ok("Taux d'occupation compris entre 0 et 100 %", 0 < min(taux) and max(taux) <= 1, f"de {min(taux):.1%} à {max(taux):.1%}")
    n1, n2 = sum(l["Nuitées consommées"] for l in t["dim_dossier"]), sum(vendues.values())
    ok("Nuitées identiques entre dossiers et exploitation", n1 == n2, f"{n1:,}")
    m1 = sum(l["Montant contrat"] for l in t["dim_dossier"])
    m2 = sum(l["Montant"] for l in t["fact_echeances"])
    m3 = sum(l["Chiffre d'affaires"] for l in t["fact_exploitation"])
    ok("Montants identiques : contrats, échéances, exploitation", m1 == m2 == m3, f"{m1:,} DT")
    s = defaultdict(int)
    for l in t["fact_echeances"]:
        s[l["Statut"]] += l["Montant"]
    ok("Contrat = encaissé + impayé + non échu", sum(s.values()) == m1 and set(s) == {"PAYÉE", "ÉCHUE IMPAYÉE", "NON ÉCHUE"},
       ", ".join(f"{k} {v:,}" for k, v in s.items()))
    ok("Aucune échéance future marquée échue", all((l["Statut"] == "NON ÉCHUE") == (l["Date échéance"] > DATE_ARRETE.isoformat()) for l in t["fact_echeances"]))
    ok("Nuitées consommées ≤ nuitées contractualisées", all(l["Nuitées consommées"] <= l["Nuitées contractualisées"] for l in t["dim_dossier"]))
    ok("Montants strictement positifs", all(l["Montant"] > 0 for l in t["fact_echeances"]))
    ok("7 échéances par dossier", len(t["fact_echeances"]) == 7 * len(t["dim_dossier"]), f"{len(t['fact_echeances']):,} échéances")
    return ctrl


def main():
    tables = generer()
    controles = controler(tables)
    for libelle, reussite, detail in controles:
        print("OK   " if reussite else "ÉCHEC", libelle, f"({detail})" if detail else "")
    if not all(c[1] for c in controles):
        sys.exit("Contrôles en échec : aucun fichier écrit.")
    SORTIE.mkdir(exist_ok=True)
    for nom, (entetes, lignes) in tables.items():
        with open(SORTIE / f"{nom}.csv", "w", encoding="utf-8", newline="") as f:
            csv.writer(f, lineterminator="\n").writerows([entetes, *lignes])
        print(f"{nom}.csv : {len(lignes):,} lignes")


if __name__ == "__main__":
    main()
