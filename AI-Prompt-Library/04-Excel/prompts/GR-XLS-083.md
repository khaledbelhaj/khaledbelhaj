# GR-XLS-083 · Ask Copilot in Excel properly

### Bien demander à Copilot dans Excel

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-083)

| Field | Value |
|---|---|
| **ID** | GR-XLS-083 |
| **CATEGORY** | Excel · Reporting and Copilot |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | Copilot in Excel, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Get a bounded, traceable and checkable analysis from Copilot in Excel.

**FR.** Obtenir de Copilot dans Excel une analyse limitée, traçable et vérifiable.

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
Get a bounded, traceable and checkable analysis from Copilot in Excel.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Prepare: table name, columns, a single question from {{BUSINESS_QUESTIONS}}.
2. Start in plan or chat mode before any change.
3. Ask for visible formulas rather than fixed values.
4. Ask for the list of excluded rows and assumptions.

# Rules
- In edit mode, Copilot changes the workbook directly: work on a copy.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ready-to-paste request, follow-up request, check grid.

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
Obtenir de Copilot dans Excel une analyse limitée, traçable et vérifiable.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Prépare : nom du tableau, colonnes, question unique tirée de {{BUSINESS_QUESTIONS}}.
2. Commence par le mode plan ou discussion avant toute modification.
3. Demande des formules visibles plutôt que des valeurs figées.
4. Demande la liste des lignes exclues et des hypothèses.

# Règles
- En mode modification, Copilot agit directement sur le classeur : travaille sur une copie.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Demande prête à coller, demande de suivi, grille de contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ready-to-paste request, follow-up request, check grid.

**FR.** Demande prête à coller, demande de suivi, grille de contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "In table Sales, compute 2025 margin by category on a new sheet, using formulas. List duplicate order_id values before you start."

**FR.** « Dans le tableau Sales, calcule la marge 2025 par category dans une nouvelle feuille, avec des formules. Liste les order_id en double avant de commencer. »

## VALIDATION · VALIDATION

**EN.** Recompute one category with SUMIFS.

**FR.** Recalculez une catégorie avec SOMME.SI.ENS.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking "analyse this file".
- Accepting a number without a formula.

**FR**

- Demander « analyse ce fichier ».
- Accepter un nombre sans formule.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** First ask what is wrong with the data. Analysis comes next.
>
> **FR.** Demandez d'abord ce qui ne va pas dans les données. L'analyse vient après.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-006](../../15-Microsoft-Copilot/prompts/GR-COP-006.md) · Analyse a table with Copilot in Excel · Analyser un tableau avec Copilot dans Excel
- [GR-COP-008](../../15-Microsoft-Copilot/prompts/GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI
- [GR-XPB-042](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-042.md) · Split work between Copilot in Excel and in Power BI · Répartir le travail entre Copilot Excel et Copilot Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
