# GR-XLS-024 · Design a PivotTable that answers a question

### Concevoir un tableau croisé qui répond à une question

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-024)

| Field | Value |
|---|---|
| **ID** | GR-XLS-024 |
| **CATEGORY** | Excel · PivotTables and Power Pivot |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Move from a question to a readable, properly formatted PivotTable.

**FR.** Passer d'une question à un tableau croisé lisible et correctement formaté.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move from a question to a readable, properly formatted PivotTable.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Turn {{BUSINESS_QUESTIONS}} into rows, columns, values and filters.
2. Choose aggregation and display: %, difference, rank.
3. Give creation and formatting steps.
4. Write the conclusion sentence to place above it.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
PivotTable recipe, settings, reading sentence.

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
Passer d'une question à un tableau croisé lisible et correctement formaté.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis {{BUSINESS_QUESTIONS}} en lignes, colonnes, valeurs et filtres.
2. Choisis l'agrégation et l'affichage : %, écart, rang.
3. Donne les étapes de création et de mise en forme.
4. Écris la phrase de conclusion à placer au-dessus.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Recette du tableau croisé, réglages, phrase de lecture.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** PivotTable recipe, settings, reading sentence.

**FR.** Recette du tableau croisé, réglages, phrase de lecture.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Which carrier is late? Rows: carrier. Columns: zone. Values: average of a 1/0 "on time" column, in %.

**FR.** Quel transporteur tarde ? Lignes : carrier. Colonnes : zone. Valeurs : moyenne d'une colonne 1/0 « à l'heure », en %.

## VALIDATION · VALIDATION

**EN.** Double-click a cell and count the source rows.

**FR.** Double-cliquez sur une cellule et comptez les lignes sources.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Leaving "Sum" on a code column.
- Forgetting to refresh after changes.

**FR**

- Laisser « Somme » sur une colonne de codes.
- Oublier d'actualiser après modification.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Use the question as the title. If the table does not answer it, change the table.
>
> **FR.** Mettez la question en titre. Si le tableau n'y répond pas, changez le tableau.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-016](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-XLS-027](GR-XLS-027.md) · Read a PivotTable from a report · Lire un tableau croisé depuis un rapport
- [GR-VIZ-003](../../20-Data-Visualization/prompts/GR-VIZ-003.md) · Choose the right chart for a question · Choisir le bon graphique pour une question

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
