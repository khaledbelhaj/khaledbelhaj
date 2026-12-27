# GR-PBI-016 · Audit a DAX measure library

### Auditer une bibliothèque de mesures DAX

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-016)

| Field | Value |
|---|---|
| **ID** | GR-PBI-016 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Spot wrong, fragile, duplicated or unused measures.

**FR.** Repérer mesures fausses, fragiles, dupliquées ou inutilisées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{USAGE_LIST}}` | Recorded uses | Usages recensés | report;users;frequency · rapport;utilisateurs;fréquence |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot wrong, fragile, duplicated or unused measures.

# Data supplied
- Measure list: {{MEASURE_LIST}}
- Recorded uses: {{USAGE_LIST}}

# Method
1. Search {{MEASURE_LIST}} for unprotected divisions, FILTER on whole tables, hard-coded dates and useless variables.
2. Group equivalent measures.
3. Cross-check with {{USAGE_LIST}} to find those no longer used.
4. Give the order of fixes.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of measure, problem, risk, fix, priority.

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
Repérer mesures fausses, fragiles, dupliquées ou inutilisées.

# Données fournies
- Liste des mesures : {{MEASURE_LIST}}
- Usages recensés : {{USAGE_LIST}}

# Méthode
1. Cherche dans {{MEASURE_LIST}} divisions non protégées, FILTER sur table entière, dates codées en dur, variables inutiles.
2. Regroupe les mesures équivalentes.
3. Croise avec {{USAGE_LIST}} pour repérer celles qui ne servent plus.
4. Donne l'ordre des corrections.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau mesure, problème, risque, correction, priorité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of measure, problem, risk, fix, priority.

**FR.** Tableau mesure, problème, risque, correction, priorité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `YEAR(Sales[order_date]) = 2024` hard-coded in 9 measures: they stop being right on 1 January.

**FR.** `YEAR(Sales[order_date]) = 2024` codé en dur dans 9 mesures : elles cesseront d'être justes au 1er janvier.

## VALIDATION · VALIDATION

**EN.** Each fixed measure keeps its value on a closed month.

**FR.** Chaque mesure corrigée garde sa valeur sur un mois clos.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Deleting a hidden measure that three others depend on.
- Judging a measure by its length.

**FR**

- Supprimer une mesure masquée qui sert à trois autres.
- Juger une mesure à sa longueur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look for hard-coded dates first. They break by themselves, without warning.
>
> **FR.** Cherchez d'abord les dates en dur. Elles tombent en panne toutes seules, sans prévenir.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX
- [GR-PBI-002](GR-PBI-002.md) · Audit a model's relationships · Auditer les relations d'un modèle
- [GR-XLS-069](../../04-Excel/prompts/GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
