# GR-PBI-011 · Make a model understandable to Copilot

### Rendre un modèle compréhensible par Copilot

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-011)

| Field | Value |
|---|---|
| **ID** | GR-PBI-011 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Prepare names, descriptions and synonyms so that AI queries the right field.

**FR.** Préparer noms, descriptions et synonymes pour que l'IA interroge le bon champ.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{USER_QUESTIONS}}` | User questions | Questions des utilisateurs | How much did we sell in March? · Combien avons-nous vendu en mars ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prepare names, descriptions and synonyms so that AI queries the right field.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Measure list: {{MEASURE_LIST}}
- User questions: {{USER_QUESTIONS}}

# Method
1. Spot technical names, abbreviations and ambiguous fields in {{MODEL_SCHEMA}}.
2. For each item in {{USER_QUESTIONS}}, say which field should answer.
3. Suggest names, descriptions, synonyms and fields to hide.
4. Build ten test questions with the expected answer.

# Rules
- Recall that Copilot in Power BI needs paid Fabric or Premium capacity and an admin setting.
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of field, problem, proposal; ten-test grid.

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
Préparer noms, descriptions et synonymes pour que l'IA interroge le bon champ.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Liste des mesures : {{MEASURE_LIST}}
- Questions des utilisateurs : {{USER_QUESTIONS}}

# Méthode
1. Repère dans {{MODEL_SCHEMA}} les noms techniques, abréviations et champs ambigus.
2. Pour chaque question de {{USER_QUESTIONS}}, dis quel champ devrait répondre.
3. Propose noms, descriptions, synonymes et champs à masquer.
4. Construis dix questions de test avec la réponse attendue.

# Règles
- Rappelle que Copilot dans Power BI exige une capacité Fabric payante ou Premium et un réglage d'administration.
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau champ, problème, proposition ; grille de dix tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of field, problem, proposal; ten-test grid.

**FR.** Tableau champ, problème, proposition ; grille de dix tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "What is our turnover?": three candidate measures. Keep Net Sales visible and describe the other two as accounting ones.

**FR.** « Quel est notre chiffre ? » : trois mesures candidates. Garder Net Sales visible et décrire les deux autres comme comptables.

## VALIDATION · VALIDATION

**EN.** Ask the ten questions and count right answers before and after.

**FR.** Posez les dix questions et notez les bonnes réponses, avant et après.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Leaving technical keys visible.
- Testing with the model's words instead of the users'.

**FR**

- Laisser visibles les clés techniques.
- Tester avec les mots du modèle et non ceux des utilisateurs.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A model that is clear to a beginner is clear to AI. The effort pays twice.
>
> **FR.** Un modèle clair pour un débutant l'est aussi pour l'IA. L'effort sert deux fois.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-007](../../15-Microsoft-Copilot/prompts/GR-COP-007.md) · Measure how reliable Copilot is on a Power BI report · Mesurer la fiabilité de Copilot sur un rapport Power BI
- [GR-PBI-022](GR-PBI-022.md) · Hide sensitive columns with OLS · Masquer des colonnes sensibles avec l'OLS
- [GR-XLS-025](../../04-Excel/prompts/GR-XLS-025.md) · Create correct calculated fields in a PivotTable · Créer des champs calculés justes dans un TCD

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
