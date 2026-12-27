# GR-PBI-001 · Design a star schema from raw tables

### Concevoir un modèle en étoile à partir de tables brutes

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-001)

| Field | Value |
|---|---|
| **ID** | GR-PBI-001 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Move from a list of tables to a clear model: facts, dimensions, grain and relationships.

**FR.** Passer d'une liste de tables à un modèle clair : faits, dimensions, grain et relations.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move from a list of tables to a clear model: facts, dimensions, grain and relationships.

# Data supplied
- Source tables: {{SOURCE_TABLES}}
- Business questions: {{BUSINESS_QUESTIONS}}

# Method
1. Derive the facts to measure and their axes from {{BUSINESS_QUESTIONS}}.
2. Define the grain of each fact in one sentence.
3. Sort {{SOURCE_TABLES}} into facts, dimensions and tables to drop.
4. Draw the model in Mermaid and check that every question can be answered.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Grain table, diagram, relationships, unanswered questions.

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
Passer d'une liste de tables à un modèle clair : faits, dimensions, grain et relations.

# Données fournies
- Tables sources : {{SOURCE_TABLES}}
- Questions métier : {{BUSINESS_QUESTIONS}}

# Méthode
1. Déduis de {{BUSINESS_QUESTIONS}} les faits à mesurer et leurs axes.
2. Définis le grain de chaque fait en une phrase.
3. Répartis {{SOURCE_TABLES}} entre faits, dimensions et tables à écarter.
4. Dessine le modèle en Mermaid et vérifie que chaque question trouve sa réponse.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau du grain, diagramme, relations, questions sans réponse.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Grain table, diagram, relationships, unanswered questions.

**FR.** Tableau du grain, diagramme, relations, questions sans réponse.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Sales: one row = one product in one order. Dimensions: Date, Customer, Product. Unanswered question: stock, for lack of a source.

**FR.** Sales : une ligne = un produit d'une commande. Dimensions : Date, Customer, Product. Question sans réponse : le stock, faute de source.

## VALIDATION · VALIDATION

**EN.** Answer three business questions with the model without creating a table.

**FR.** Répondez à trois questions métier avec le modèle, sans créer de table.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- One big flat table "to go fast".
- Mixing two grains in one fact.

**FR**

- Une grande table plate « pour aller vite ».
- Mélanger deux grains dans un même fait.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If you cannot say what one row is, do not connect anything yet.
>
> **FR.** Si vous ne savez pas dire ce qu'est une ligne, ne reliez rien encore.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-006](GR-PBI-006.md) · Connect two fact tables without distorting totals · Relier deux tables de faits sans fausser les totaux
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot
- [GR-DAX-001](../../06-DAX/prompts/GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
