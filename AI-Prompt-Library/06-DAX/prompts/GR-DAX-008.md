# GR-DAX-008 · Create a reliable rolling 12-month total

### Créer un cumul glissant sur 12 mois fiable

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-008)

| Field | Value |
|---|---|
| **ID** | GR-DAX-008 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Smooth seasonality with a rolling 12-month total that stays blank until 12 months exist.

**FR.** Lisser la saisonnalité avec un cumul glissant sur 12 mois qui se tait tant que 12 mois ne sont pas disponibles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{DATE_TABLE}}` | Date table | Table de dates | 'Date'[Date] · 'Date'[Date] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Smooth seasonality with a rolling 12-month total that stays blank until 12 months exist.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Date table: {{DATE_TABLE}}

# Method
1. Write the 12-month total with {{BASE_MEASURE}} and {{DATE_TABLE}}.
2. Add a guard when history is shorter.
3. Give the matching rolling monthly average.
4. Explain when to prefer it over YTD.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two measures, display rule, recommended line chart.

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
Lisser la saisonnalité avec un cumul glissant sur 12 mois qui se tait tant que 12 mois ne sont pas disponibles.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Table de dates : {{DATE_TABLE}}

# Méthode
1. Écris le cumul sur 12 mois avec {{BASE_MEASURE}} et {{DATE_TABLE}}.
2. Ajoute un garde-fou quand l'historique est plus court.
3. Donne la moyenne mensuelle glissante correspondante.
4. Explique quand préférer ce calcul au YTD.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Deux mesures, règle d'affichage, courbe conseillée.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two measures, display rule, recommended line chart.

**FR.** Deux mesures, règle d'affichage, courbe conseillée.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `R12 = CALCULATE([Sales], DATESINPERIOD('Date'[Date], MAX('Date'[Date]), -12, MONTH))`: in December it equals the calendar-year total.

**FR.** `R12 = CALCULATE([Sales], DATESINPERIOD('Date'[Date], MAX('Date'[Date]), -12, MONTH))` : en décembre, la valeur est celle de l'année civile.

## VALIDATION · VALIDATION

**EN.** December 2025 must equal the 2025 total.

**FR.** Décembre 2025 doit être égal au total 2025.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing a 5-month total labelled "12 months".
- Mixing full months with the current one.

**FR**

- Afficher un cumul sur 5 mois sous le nom « 12 mois ».
- Mélanger mois complets et mois en cours.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show the rolling view to the board and the monthly view to teams. Each gets the pace of its decisions.
>
> **FR.** Montrez le glissant au comité, le mensuel aux équipes. Chacun a la fréquence de ses décisions.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-046](../../04-Excel/prompts/GR-XLS-046.md) · Spread an annual budget by month · Répartir un budget annuel par mois
- [GR-DAT-008](../../08-Data-Analysis/prompts/GR-DAT-008.md) · Forecast a monthly series and measure the error · Prévoir une série mensuelle et mesurer l'erreur
- [GR-SQL-004](../../07-SQL/prompts/GR-SQL-004.md) · Compare two periods in a single query · Comparer deux périodes dans une même requête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
