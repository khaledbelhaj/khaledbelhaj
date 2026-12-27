# GR-XPB-018 · Turn a Power Pivot model into a Power BI model

### Transformer un modèle Power Pivot en modèle Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-018)

| Field | Value |
|---|---|
| **ID** | GR-XPB-018 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Import an existing model and fix what Excel was limiting.

**FR.** Importer un modèle existant et corriger ce qui était limité par Excel.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Import an existing model and fix what Excel was limiting.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Measure list: {{MEASURE_LIST}}

# Method
1. Describe the import and what does not follow.
2. Review relationships, date table and folders.
3. Spot measures to modernise.
4. Set the totals to compare.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Steps, rework list, improvements, check.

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
Importer un modèle existant et corriger ce qui était limité par Excel.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Liste des mesures : {{MEASURE_LIST}}

# Méthode
1. Décris l'import et ce qui ne suit pas.
2. Revois relations, table de dates et dossiers.
3. Repère les mesures à moderniser.
4. Établis les totaux à comparer.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étapes, liste de reprise, améliorations, contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Steps, rework list, improvements, check.

**FR.** Étapes, liste de reprise, améliorations, contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Sheets, PivotTables and macros are not imported: only queries, model and measures are.

**FR.** Feuilles, tableaux croisés et macros ne sont pas importés : seuls requêtes, modèle et mesures le sont.

## VALIDATION · VALIDATION

**EN.** Ten measures compared under the same filter.

**FR.** Dix mesures comparées au même filtre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Rebuilding by hand a model that can be imported.
- Keeping tables linked to dead sheets.

**FR**

- Reconstruire à la main un modèle importable.
- Garder les tables liées à des feuilles mortes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If you know Power Pivot, you already know half of Power BI.
>
> **FR.** Si vous connaissez Power Pivot, vous connaissez déjà la moitié de Power BI.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot
- [GR-XLS-064](../../04-Excel/prompts/GR-XLS-064.md) · Import a PDF into Excel and check it · Importer un PDF dans Excel et le contrôler
- [GR-PBI-015](../../03-Power-BI/prompts/GR-PBI-015.md) · Run a full audit of a Power BI model · Réaliser l'audit complet d'un modèle Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
