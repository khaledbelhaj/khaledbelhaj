# GR-XLS-026 · Build a Power Pivot model

### Construire un modèle Power Pivot

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-026)

| Field | Value |
|---|---|
| **ID** | GR-XLS-026 |
| **CATEGORY** | Excel · PivotTables and Power Pivot |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Link several tables in Excel without cascading VLOOKUPs.

**FR.** Relier plusieurs tables dans Excel sans RECHERCHEV en cascade.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Link several tables in Excel without cascading VLOOKUPs.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Business questions: {{BUSINESS_QUESTIONS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Choose the fact table and dimensions in {{TABLE_STRUCTURE}}.
2. Give the relationships to create and their direction.
3. Write three DAX measures answering {{BUSINESS_QUESTIONS}}.
4. State when to move to Power BI.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagram, measures, Excel steps, switch criterion.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Relier plusieurs tables dans Excel sans RECHERCHEV en cascade.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Questions métier : {{BUSINESS_QUESTIONS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Choisis la table de faits et les dimensions dans {{TABLE_STRUCTURE}}.
2. Donne les relations à créer et leur sens.
3. Écris trois mesures DAX répondant à {{BUSINESS_QUESTIONS}}.
4. Indique quand passer à Power BI.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma, mesures, étapes dans Excel, critère de passage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagram, measures, Excel steps, switch criterion.

**FR.** Schéma, mesures, étapes dans Excel, critère de passage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** In Excel: `Active customers:=DISTINCTCOUNT(Sales[customer_id])`, with `:=` rather than `=`.

**FR.** Dans Excel : `Clients actifs:=DISTINCTCOUNT(Sales[customer_id])`, avec `:=` et non `=`.

## VALIDATION · VALIDATION

**EN.** The model total equals the source sheet sum.

**FR.** Le total du modèle égale la somme de la feuille source.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Linking two tables on a duplicated key.
- Looking for Power Pivot on Mac: it is not available there.

**FR**

- Relier deux tables sur une clé en double.
- Chercher Power Pivot sur Mac : il n'y est pas disponible.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Three VLOOKUPs to the same table: that is the sign you need a model.
>
> **FR.** Trois RECHERCHEV sur la même table : c'est le signal qu'il faut un modèle.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-018](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-018.md) · Turn a Power Pivot model into a Power BI model · Transformer un modèle Power Pivot en modèle Power BI
- [GR-PBI-001](../../03-Power-BI/prompts/GR-PBI-001.md) · Design a star schema from raw tables · Concevoir un modèle en étoile à partir de tables brutes
- [GR-XPB-016](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
