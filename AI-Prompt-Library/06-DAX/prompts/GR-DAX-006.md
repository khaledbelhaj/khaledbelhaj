# GR-DAX-006 · Compare year on year on equal days

### Comparer N et N-1 à nombre de jours égal

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-006)

| Field | Value |
|---|---|
| **ID** | GR-DAX-006 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Make the prior-year comparison fair when the current period is incomplete.

**FR.** Rendre la comparaison avec l'an passé juste quand la période en cours est incomplète.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{DATE_TABLE}}` | Date table | Table de dates | 'Date'[Date] · 'Date'[Date] |
| `{{LAST_DATA_DATE}}` | Last data date | Dernière date de données | 2025-09-30 · 2025-09-30 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make the prior-year comparison fair when the current period is incomplete.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Date table: {{DATE_TABLE}}
- Last data date: {{LAST_DATA_DATE}}

# Method
1. Determine the last date with data from {{LAST_DATA_DATE}}.
2. Write a prior-year version limited to the same number of days.
3. Explain the effect of 29 February and of working days.
4. Suggest the caption to show under the visual.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Equal-days prior-year measure, working-days variant, caption, limits.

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
Rendre la comparaison avec l'an passé juste quand la période en cours est incomplète.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Table de dates : {{DATE_TABLE}}
- Dernière date de données : {{LAST_DATA_DATE}}

# Méthode
1. Détermine la dernière date avec données à partir de {{LAST_DATA_DATE}}.
2. Écris une version N-1 limitée au même nombre de jours.
3. Explique l'effet du 29 février et des jours ouvrés.
4. Propose le libellé à afficher sous le visuel.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Mesure N-1 à jours égaux, variante à jours ouvrés, libellé, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Equal-days prior-year measure, working-days variant, caption, limits.

**FR.** Mesure N-1 à jours égaux, variante à jours ouvrés, libellé, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** On 12 December 2025, `VAR LastD = CALCULATE(MAX(Sales[order_date]), ALL(Sales))` then `CALCULATE([Sales], SAMEPERIODLASTYEAR(FILTER(VALUES('Date'[Date]), 'Date'[Date] <= LastD)))` compares 12 days with 12 days.

**FR.** Au 12 décembre 2025, `VAR LastD = CALCULATE(MAX(Sales[order_date]), ALL(Sales))` puis `CALCULATE([Sales], SAMEPERIODLASTYEAR(FILTER(VALUES('Date'[Date]), 'Date'[Date] <= LastD)))` compare 12 jours à 12 jours.

## VALIDATION · VALIDATION

**EN.** Compare the prior-year value with a sum filtered manually on the same dates.

**FR.** Comparez la valeur N-1 à une somme filtrée manuellement sur les mêmes dates.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using TODAY() when data stops the day before.
- Not stating the rule in the report.

**FR**

- Prendre TODAY() alors que les données s'arrêtent la veille.
- Taire la règle dans le rapport.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write "equal days" in the title. Readers will stop recalculating on their own.
>
> **FR.** Affichez « à jours égaux » dans le titre. Le lecteur cessera de recalculer dans son coin.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-014](../../04-Excel/prompts/GR-XLS-014.md) · Compute delays in working days · Calculer des délais en jours ouvrés
- [GR-FIN-003](../../09-Finance-Accounting/prompts/GR-FIN-003.md) · Test the year-end cut-off · Vérifier la séparation des exercices
- [GR-XLS-051](../../04-Excel/prompts/GR-XLS-051.md) · Manage a leave tracker · Gérer un suivi des congés

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
