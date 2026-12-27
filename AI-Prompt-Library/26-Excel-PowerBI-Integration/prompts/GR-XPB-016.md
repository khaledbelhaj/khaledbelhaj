# GR-XPB-016 · Analyse a Power BI model from Excel

### Analyser un modèle Power BI depuis Excel

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-016)

| Field | Value |
|---|---|
| **ID** | GR-XPB-016 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Use a published model in a PivotTable without exporting data.

**FR.** Exploiter un modèle publié dans un tableau croisé, sans exporter de données.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Use a published model in a PivotTable without exporting data.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Measure list: {{MEASURE_LIST}}

# Method
1. Give the steps to connect and the rights needed.
2. Choose useful measures from {{MEASURE_LIST}}.
3. Build the PivotTable step by step.
4. Explain what is impossible: implicit measures, editing data.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Steps, PivotTable recipe, limits, troubleshooting.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Exploiter un modèle publié dans un tableau croisé, sans exporter de données.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Liste des mesures : {{MEASURE_LIST}}

# Méthode
1. Donne les étapes pour se connecter et les droits nécessaires.
2. Choisis dans {{MEASURE_LIST}} les mesures utiles.
3. Construis le tableau croisé pas à pas.
4. Explique ce qui est impossible : mesures implicites, modification des données.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étapes, recette du tableau croisé, limites, dépannage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Steps, PivotTable recipe, limits, troubleshooting.

**FR.** Étapes, recette du tableau croisé, limites, dépannage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Dragging a numeric column into Values fails: a model measure is required.

**FR.** Faire glisser une colonne numérique dans Valeurs échoue : il faut une mesure du modèle.

## VALIDATION · VALIDATION

**EN.** The value equals the Power BI report with the same filters.

**FR.** La valeur égale celle du rapport Power BI avec les mêmes filtres.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Exporting then reworking offline.
- Asking for full access just to read.

**FR**

- Exporter puis retravailler hors connexion.
- Demander un accès complet pour une simple lecture.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** It is the best bridge for finance people: their tool, your definitions.
>
> **FR.** C'est le meilleur pont pour les financiers : leur outil, vos définitions.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-024](../../04-Excel/prompts/GR-XLS-024.md) · Design a PivotTable that answers a question · Concevoir un tableau croisé qui répond à une question
- [GR-XPB-006](GR-XPB-006.md) · Migrate PivotTables to Power BI · Migrer des tableaux croisés vers Power BI
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
