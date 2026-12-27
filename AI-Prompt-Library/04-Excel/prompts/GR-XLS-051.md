# GR-XLS-051 · Manage a leave tracker

### Gérer un suivi des congés

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-051)

| Field | Value |
|---|---|
| **ID** | GR-XLS-051 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Human resources, Manager, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Compute entitlement, days taken, balance and overlaps in a team.

**FR.** Calculer droits, jours pris, solde et chevauchements dans une équipe.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LEAVE_RULES}}` | Leave rules | Règles de congés | 2 days per month worked · 2 jours par mois travaillé |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{TEAM_SIZE}}` | Team size | Taille de l'équipe | 4 people · 4 personnes |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compute entitlement, days taken, balance and overlaps in a team.

# Data supplied
- Leave rules: {{LEAVE_RULES}}
- Table structure: {{TABLE_STRUCTURE}}
- Team size: {{TEAM_SIZE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Turn {{LEAVE_RULES}} into an accrual formula.
2. Compute working days taken and balance per person.
3. Flag days when too many of a {{TEAM_SIZE}} team are away.
4. Handle carry-over and mid-year arrivals.

# Rules
- Do not record medical reasons: a category is enough.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet structure, formulas, attendance alert.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Calculer droits, jours pris, solde et chevauchements dans une équipe.

# Données fournies
- Règles de congés : {{LEAVE_RULES}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Taille de l'équipe : {{TEAM_SIZE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis {{LEAVE_RULES}} en formule d'acquisition.
2. Calcule jours ouvrés pris et solde par personne.
3. Signale les jours où trop de personnes d'une équipe de {{TEAM_SIZE}} sont absentes.
4. Prévois le report et l'arrivée en cours d'année.

# Règles
- N'enregistre pas de motif médical : une catégorie suffit.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Structure des feuilles, formules, alerte de présence.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet structure, formulas, attendance alert.

**FR.** Structure des feuilles, formules, alerte de présence.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Joined on 1 April, 24 days a year: 24 × 9/12 = 18 days.

**FR.** Arrivée le 1er avril, 24 jours par an : 24 × 9/12 = 18 jours.

## VALIDATION · VALIDATION

**EN.** Check one part-timer, one arrival and one departure.

**FR.** Vérifiez un temps partiel, une arrivée et un départ.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting calendar days.
- Sharing everyone's details with the whole team.

**FR**

- Compter les jours calendaires.
- Partager le détail de tous avec toute l'équipe.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| NETWORKDAYS.INTL | NB.JOURS.OUVRES.INTL | Excel 2016 or earlier | Available · Disponible |
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show the team "away", never the reason.
>
> **FR.** Affichez à l'équipe « absent », jamais la raison.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-006](../../06-DAX/prompts/GR-DAX-006.md) · Compare year on year on equal days · Comparer N et N-1 à nombre de jours égal
- [GR-XLS-014](GR-XLS-014.md) · Compute delays in working days · Calculer des délais en jours ouvrés
- [GR-FIN-014](../../09-Finance-Accounting/prompts/GR-FIN-014.md) · Analyse working capital turnover · Analyser la rotation du besoin en fonds de roulement

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
