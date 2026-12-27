# GR-XLS-014 · Compute delays in working days

### Calculer des délais en jours ouvrés

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-014)

| Field | Value |
|---|---|
| **ID** | GR-XLS-014 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Measure a delay or a due date taking weekends and holidays into account.

**FR.** Mesurer un délai ou une échéance en tenant compte des week-ends et jours fériés.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATE_COLUMNS}}` | Date columns | Colonnes de dates | order_date, delivery_date · order_date, delivery_date |
| `{{WEEKEND_RULE}}` | Weekend rule | Règle de week-end | Saturday and Sunday · Samedi et dimanche |
| `{{HOLIDAY_LIST}}` | Public holidays | Jours fériés | 2026-01-01, 2026-01-14, 2026-03-20 · 2026-01-01, 2026-01-14, 2026-03-20 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure a delay or a due date taking weekends and holidays into account.

# Data supplied
- Date columns: {{DATE_COLUMNS}}
- Weekend rule: {{WEEKEND_RULE}}
- Public holidays: {{HOLIDAY_LIST}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. State whether the first day counts.
2. Write the formula with {{WEEKEND_RULE}} and {{HOLIDAY_LIST}}.
3. Handle blank dates and ends before starts.
4. Also compute the due date from a number of days.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two formulas, weekend code used, tests.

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
Mesurer un délai ou une échéance en tenant compte des week-ends et jours fériés.

# Données fournies
- Colonnes de dates : {{DATE_COLUMNS}}
- Règle de week-end : {{WEEKEND_RULE}}
- Jours fériés : {{HOLIDAY_LIST}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Précise si le premier jour compte.
2. Écris la formule avec {{WEEKEND_RULE}} et {{HOLIDAY_LIST}}.
3. Gère dates vides et fins antérieures au début.
4. Calcule aussi la date limite à partir d'un nombre de jours.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Deux formules, code de week-end utilisé, tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two formulas, weekend code used, tests.

**FR.** Deux formules, code de week-end utilisé, tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Friday and Saturday weekend: `=NETWORKDAYS.INTL(A2,B2,7,Holidays)`; Saturday and Sunday: code 1.

**FR.** Week-end vendredi et samedi : `=NB.JOURS.OUVRES.INTL(A2;B2;7;Feries)` ; samedi et dimanche : code 1.

## VALIDATION · VALIDATION

**EN.** Count one case by hand on a calendar.

**FR.** Comptez un cas à la main sur un calendrier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting that the start day is counted.
- Leaving last year's holiday list.

**FR**

- Oublier que le jour de départ est compté.
- Laisser la liste des jours fériés de l'an passé.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| NETWORKDAYS.INTL | NB.JOURS.OUVRES.INTL | Excel 2016 or earlier | Available · Disponible |
| WORKDAY.INTL | SERIE.JOUR.OUVRE.INTL | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write the counting rule in the header. "5 days" can mean three different things.
>
> **FR.** Écrivez la règle de comptage dans l'en-tête. « 5 jours » veut dire trois choses différentes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-016](GR-XLS-016.md) · Create an automatic calendar or schedule · Créer un calendrier ou planning automatique
- [GR-FIN-014](../../09-Finance-Accounting/prompts/GR-FIN-014.md) · Analyse working capital turnover · Analyser la rotation du besoin en fonds de roulement
- [GR-DAX-006](../../06-DAX/prompts/GR-DAX-006.md) · Compare year on year on equal days · Comparer N et N-1 à nombre de jours égal

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
