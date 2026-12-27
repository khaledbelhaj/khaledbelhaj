# GR-PBI-015 · Run a full audit of a Power BI model

### Réaliser l'audit complet d'un modèle Power BI

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-015)

| Field | Value |
|---|---|
| **ID** | GR-PBI-015 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Get a ranked diagnosis of an existing model with a realistic action plan.

**FR.** Obtenir un diagnostic hiérarchisé d'un modèle existant, avec un plan d'action réaliste.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{COLUMN_STATS}}` | Column statistics | Statistiques des colonnes | OrderDateTime: 2.1M values, 38% of model · OrderDateTime : 2,1 M de valeurs, 38 % du modèle |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a ranked diagnosis of an existing model with a realistic action plan.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Measure list: {{MEASURE_LIST}}
- Column statistics: {{COLUMN_STATS}}
- Known issues: {{KNOWN_ISSUES}}

# Method
1. Assess five areas: accuracy, model, DAX, performance, maintenance.
2. Base each finding on an element of {{MODEL_SCHEMA}}, {{MEASURE_LIST}} or {{COLUMN_STATS}}.
3. Link findings to {{KNOWN_ISSUES}}.
4. Rank actions by impact and effort, with a test for each.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ten-line summary, findings table with evidence, plan in three batches.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant Power BI senior, attentif au modèle avant les visuels.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir un diagnostic hiérarchisé d'un modèle existant, avec un plan d'action réaliste.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Liste des mesures : {{MEASURE_LIST}}
- Statistiques des colonnes : {{COLUMN_STATS}}
- Problèmes connus : {{KNOWN_ISSUES}}

# Méthode
1. Évalue cinq axes : exactitude, modèle, DAX, performance, maintenance.
2. Appuie chaque constat sur un élément de {{MODEL_SCHEMA}}, {{MEASURE_LIST}} ou {{COLUMN_STATS}}.
3. Relie les constats à {{KNOWN_ISSUES}}.
4. Classe les actions par effet et effort, avec un test pour chacune.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Synthèse de dix lignes, tableau des constats avec preuve, plan en trois lots.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ten-line summary, findings table with evidence, plan in three batches.

**FR.** Synthèse de dix lignes, tableau des constats avec preuve, plan en trois lots.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Finding: 14 measures divide with "/". Evidence: list. Effect: errors on zero budget. Action: DIVIDE. Effort: 1 h.

**FR.** Constat : 14 mesures divisent avec « / ». Preuve : liste. Effet : erreurs à budget nul. Action : DIVIDE. Effort : 1 h.

## VALIDATION · VALIDATION

**EN.** Reproduce two randomly chosen findings yourself.

**FR.** Reproduisez vous-même deux constats pris au hasard.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Delivering 60 findings without priorities.
- Criticising style before accuracy.

**FR**

- Rendre 60 constats sans priorité.
- Critiquer le style avant l'exactitude.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Open the audit with what works. The owner will read the rest.
>
> **FR.** Commencez le rapport d'audit par ce qui fonctionne. Le propriétaire lira la suite.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-018](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-018.md) · Turn a Power Pivot model into a Power BI model · Transformer un modèle Power Pivot en modèle Power BI
- [GR-PBI-017](GR-PBI-017.md) · Shrink a model · Réduire la taille d'un modèle
- [GR-XPB-017](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-017.md) · Write CUBE formulas on a Power BI model · Écrire des formules CUBE sur un modèle Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
