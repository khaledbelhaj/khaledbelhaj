# GR-PBI-018 · Optimise a DirectQuery report

### Optimiser un rapport DirectQuery

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-018)

| Field | Value |
|---|---|
| **ID** | GR-PBI-018 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Make a DirectQuery report usable by cutting the number and cost of queries.

**FR.** Rendre un rapport DirectQuery utilisable en réduisant le nombre et le coût des requêtes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VISUAL_LIST}}` | Visual list | Liste des visuels | 4 cards, 1 line chart, 1 matrix · 4 cartes, 1 courbe, 1 matrice |
| `{{SOURCE_TYPE}}` | Source type | Type de source | SharePoint folder of Excel files · Dossier SharePoint de fichiers Excel |
| `{{SERVER_TIMINGS}}` | Server timings | Temps serveur | SE 1,620 ms, FE 90 ms, 14 queries · SE 1 620 ms, FE 90 ms, 14 requêtes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make a DirectQuery report usable by cutting the number and cost of queries.

# Data supplied
- Visual list: {{VISUAL_LIST}}
- Source type: {{SOURCE_TYPE}}
- Server timings: {{SERVER_TIMINGS}}

# Method
1. Count the queries fired by each page of {{VISUAL_LIST}}.
2. Find in {{SERVER_TIMINGS}} those the database runs slowly.
3. Suggest actions on the report, the model, then the {{SOURCE_TYPE}} database.
4. State what would justify moving to Import.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three-level plan, order of execution, stop criterion.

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
Rendre un rapport DirectQuery utilisable en réduisant le nombre et le coût des requêtes.

# Données fournies
- Liste des visuels : {{VISUAL_LIST}}
- Type de source : {{SOURCE_TYPE}}
- Temps serveur : {{SERVER_TIMINGS}}

# Méthode
1. Compte les requêtes déclenchées par chaque page de {{VISUAL_LIST}}.
2. Repère dans {{SERVER_TIMINGS}} celles que la base exécute lentement.
3. Propose des actions côté rapport, modèle puis base {{SOURCE_TYPE}}.
4. Indique ce qui justifierait de passer en Import.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan en trois niveaux, ordre d'exécution, critère d'arrêt.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three-level plan, order of execution, stop criterion.

**FR.** Plan en trois niveaux, ordre d'exécution, critère d'arrêt.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Page with 16 visuals, 16 queries per click. Go down to 6 visuals and enable the "Apply" button on slicers.

**FR.** Page à 16 visuels, 16 requêtes par clic. Passer à 6 visuels et activer le bouton « Appliquer » sur les segments.

## VALIDATION · VALIDATION

**EN.** Time the same action before and after, at the same time of day.

**FR.** Chronométrez la même action avant et après, à la même heure.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Adding indexes without the database administrator.
- Testing alone at 7 pm.

**FR**

- Ajouter des index sans l'administrateur de la base.
- Tester seul à 19 h.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Before blaming the database, remove half the visuals.
>
> **FR.** Avant d'accuser la base, retirez la moitié des visuels.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-005](../../07-SQL/prompts/GR-SQL-005.md) · Optimise a query from its plan · Optimiser une requête à partir de son plan
- [GR-PBI-009](GR-PBI-009.md) · Decide on a composite model · Décider d'un modèle composite
- [GR-DAX-026](../../06-DAX/prompts/GR-DAX-026.md) · Write DAX control queries · Écrire des requêtes DAX de contrôle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
