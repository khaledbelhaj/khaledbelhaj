# GR-DAX-010 · Build a dynamic 80/20 Pareto

### Construire un Pareto 80/20 dynamique

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-010)

| Field | Value |
|---|---|
| **ID** | GR-DAX-010 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Identify the items making 80% of the total while respecting report filters.

**FR.** Identifier les éléments qui font 80 % du total, en respectant les filtres du rapport.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{ANALYSIS_DIMENSION}}` | Analysis dimension | Axe d'analyse | Region · Région |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Identify the items making 80% of the total while respecting report filters.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Analysis dimension: {{ANALYSIS_DIMENSION}}
- Threshold: {{THRESHOLD}}

# Method
1. Compute the descending running total of {{BASE_MEASURE}} over {{ANALYSIS_DIMENSION}}.
2. Turn it into a cumulative share and flag items under {{THRESHOLD}}.
3. Handle ties and negative values.
4. Provide a "number of items to reach the threshold" measure.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three measures, combo chart settings, performance note.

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
Identifier les éléments qui font 80 % du total, en respectant les filtres du rapport.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Axe d'analyse : {{ANALYSIS_DIMENSION}}
- Seuil : {{THRESHOLD}}

# Méthode
1. Calcule le cumul décroissant de {{BASE_MEASURE}} sur {{ANALYSIS_DIMENSION}}.
2. Convertis-le en part cumulée et marque les éléments sous {{THRESHOLD}}.
3. Traite les ex æquo et les valeurs négatives.
4. Donne une mesure « nombre d'éléments pour atteindre le seuil ».

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois mesures, réglage du graphique combiné, note sur les performances.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three measures, combo chart settings, performance note.

**FR.** Trois mesures, réglage du graphique combiné, note sur les performances.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** In the deduplicated Sales.xlsx, 19 customers out of 80 make 80% of revenue.

**FR.** Sur Sales.xlsx dédoublonné, 19 clients sur 80 réalisent 80 % du chiffre d'affaires.

## VALIDATION · VALIDATION

**EN.** Export the list, sort it in Excel and recompute the cumulative share.

**FR.** Exportez la liste, triez dans Excel et recalculez la part cumulée.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using ALL instead of ALLSELECTED and ignoring slicers.
- Including credit notes in the ranking.

**FR**

- Utiliser ALL au lieu d'ALLSELECTED et ignorer les segments.
- Inclure les avoirs dans le classement.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** 80/20 is not a law. Show your real ratio: 24% of customers make 80% of sales, for example.
>
> **FR.** Le 80/20 n'est pas une loi. Affichez votre vrai ratio : 24 % des clients font 80 % des ventes, par exemple.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-015](../../04-Excel/prompts/GR-XLS-015.md) · Build running totals and ranks without macros · Construire un cumul et un rang sans macro
- [GR-DAX-016](GR-DAX-016.md) · Make titles and measures dynamic · Rendre les titres et mesures dynamiques
- [GR-SQL-003](../../07-SQL/prompts/GR-SQL-003.md) · Compute running totals and ranks with window functions · Calculer cumuls et rangs avec les fonctions de fenêtre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
