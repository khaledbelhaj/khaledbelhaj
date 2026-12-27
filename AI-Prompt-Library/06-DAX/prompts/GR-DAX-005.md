# GR-DAX-005 · Build the full time intelligence set

### Bâtir le jeu complet de Time Intelligence

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-005)

| Field | Value |
|---|---|
| **ID** | GR-DAX-005 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Produce YTD, QTD, MTD, prior-year and variance measures in one pass, consistent with each other.

**FR.** Produire d'un coup les mesures YTD, QTD, MTD, N-1 et variations, cohérentes entre elles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{DATE_TABLE}}` | Date table | Table de dates | 'Date'[Date] · 'Date'[Date] |
| `{{FISCAL_YEAR_END}}` | Fiscal year end | Fin d'exercice | 30 June · 30 juin |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce YTD, QTD, MTD, prior-year and variance measures in one pass, consistent with each other.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Date table: {{DATE_TABLE}}
- Fiscal year end: {{FISCAL_YEAR_END}}

# Method
1. Check that {{DATE_TABLE}} is complete, without gaps, and marked as a date table.
2. Write MTD, QTD, YTD, prior-year, variance and variance % measures from {{BASE_MEASURE}}.
3. Adapt the YTD to {{FISCAL_YEAR_END}}.
4. Neutralise future periods.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of measures (name, code, use), naming convention, three checks.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Produire d'un coup les mesures YTD, QTD, MTD, N-1 et variations, cohérentes entre elles.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Table de dates : {{DATE_TABLE}}
- Fin d'exercice : {{FISCAL_YEAR_END}}

# Méthode
1. Vérifie que {{DATE_TABLE}} est complète, sans trou, et marquée comme table de dates.
2. Écris les mesures MTD, QTD, YTD, année précédente, écart et écart % à partir de {{BASE_MEASURE}}.
3. Adapte le YTD à {{FISCAL_YEAR_END}}.
4. Neutralise les périodes futures.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des mesures (nom, code, usage), convention de nommage, trois contrôles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of measures (name, code, use), naming convention, three checks.

**FR.** Tableau des mesures (nom, code, usage), convention de nommage, trois contrôles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Year ending 30 June: `Sales YTD = TOTALYTD([Sales], 'Date'[Date], "6-30")`. Prior year: `CALCULATE([Sales], SAMEPERIODLASTYEAR('Date'[Date]))`.

**FR.** Exercice clos le 30 juin : `Sales YTD = TOTALYTD([Sales], 'Date'[Date], "6-30")`. Année précédente : `CALCULATE([Sales], SAMEPERIODLASTYEAR('Date'[Date]))`.

## VALIDATION · VALIDATION

**EN.** December YTD, on a calendar year, must equal the annual total.

**FR.** Le YTD de décembre, en année civile, doit être égal au total annuel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using the date column of the fact table.
- Comparing the current partial month with a full month last year.

**FR**

- Utiliser la date de la table de faits.
- Comparer un mois en cours à un mois complet de l'an passé.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A partial month compared with a full month causes more false alarms than all bugs combined.
>
> **FR.** Un mois incomplet comparé à un mois complet déclenche plus de fausses alertes que tous les bugs réunis.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-010](../../05-Power-Query/prompts/GR-PQ-010.md) · Generate a full dynamic calendar · Générer un calendrier dynamique complet
- [GR-DAX-006](GR-DAX-006.md) · Compare year on year on equal days · Comparer N et N-1 à nombre de jours égal
- [GR-XPB-009](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
