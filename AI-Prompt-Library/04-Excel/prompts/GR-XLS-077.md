# GR-XLS-077 · Structure a workbook from the start

### Structurer un classeur dès le départ

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-077)

| Field | Value |
|---|---|
| **ID** | GR-XLS-077 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Start with a clear organisation to avoid rebuilds.

**FR.** Partir d'une organisation claire pour éviter les refontes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_REQUEST}}` | Business request | Demande métier | Sales by region, returns deducted, year 2025 · Ventes par région, retours déduits, année 2025 |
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
Start with a clear organisation to avoid rebuilds.

# Data supplied
- Business request: {{BUSINESS_REQUEST}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Propose sheets: parameters, data, calculations, output, checks.
2. Define structured tables, names and colour code.
3. Describe the first check sheet.
4. List what must never be done in this workbook.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Plan, conventions, check sheet, prohibitions.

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
Partir d'une organisation claire pour éviter les refontes.

# Données fournies
- Demande métier : {{BUSINESS_REQUEST}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Propose les feuilles : paramètres, données, calculs, restitution, contrôle.
2. Définis tableaux structurés, noms et code couleur.
3. Décris la première feuille de contrôle.
4. Liste ce qu'il faudra ne jamais faire dans ce classeur.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan, conventions, feuille de contrôle, interdits.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Plan, conventions, check sheet, prohibitions.

**FR.** Plan, conventions, feuille de contrôle, interdits.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Inputs in blue, formulas in black, external links in green. One column = one single formula.

**FR.** Saisie en bleu, formule en noir, lien externe en vert. Une colonne = une seule formule.

## VALIDATION · VALIDATION

**EN.** A colleague adds a month without changing a formula.

**FR.** Un collègue ajoute un mois sans modifier de formule.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- One sheet per month.
- Merged cells in the data.

**FR**

- Une feuille par mois.
- Des cellules fusionnées dans les données.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Twelve identical sheets are a table that does not know it yet.
>
> **FR.** Douze feuilles identiques sont une table qui s'ignore.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-001](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-XPB-028](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-028.md) · Prepare a reliable source workbook · Préparer un classeur source fiable
- [GR-XPB-013](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-013.md) · Produce a data dictionary from a workbook · Produire un dictionnaire de données depuis un classeur

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
