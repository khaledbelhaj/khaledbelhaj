# GR-XPB-001 · Turn a complex Excel workbook into a Power BI model

### Transformer un classeur Excel complexe en modèle Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-001)

| Field | Value |
|---|---|
| **ID** | GR-XPB-001 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Extract data, rules and outputs from a workbook to build a clean model.

**FR.** Extraire d'un classeur les données, les règles et les sorties pour bâtir un modèle propre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{WORKBOOK_DESCRIPTION}}` | Workbook description | Description du classeur | 14 sheets, annual budget, 3 authors · 14 feuilles, budget annuel, 3 auteurs |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Extract data, rules and outputs from a workbook to build a clean model.

# Data supplied
- Workbook description: {{WORKBOOK_DESCRIPTION}}
- Excel formulas: {{EXCEL_FORMULAS}}
- Business questions: {{BUSINESS_QUESTIONS}}

# Method
1. Classify each sheet: data, parameter, calculation, output, useless.
2. Derive facts and dimensions from data sheets.
3. Map each calculation to a measure, a Power Query step or removal.
4. Give the build order and the first total to reconcile.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet table, model diagram, calculation table, five-step plan.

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
Extraire d'un classeur les données, les règles et les sorties pour bâtir un modèle propre.

# Données fournies
- Description du classeur : {{WORKBOOK_DESCRIPTION}}
- Formules Excel : {{EXCEL_FORMULAS}}
- Questions métier : {{BUSINESS_QUESTIONS}}

# Méthode
1. Classe chaque feuille : donnée, paramètre, calcul, sortie, inutile.
2. Déduis faits et dimensions des feuilles de données.
3. Associe chaque calcul à une mesure, une étape Power Query ou un abandon.
4. Donne l'ordre de construction et le premier total à rapprocher.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des feuilles, schéma du modèle, table des calculs, plan en cinq étapes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet table, model diagram, calculation table, five-step plan.

**FR.** Tableau des feuilles, schéma du modèle, table des calculs, plan en cinq étapes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 14 sheets: 12 identical monthly ones become one fact table; "Rates" becomes a dimension; "Summary" becomes a page.

**FR.** 14 feuilles : 12 mensuelles identiques deviennent une table de faits ; « Taux » devient une dimension ; « Synthèse » devient une page.

## VALIDATION · VALIDATION

**EN.** The first total matches in Excel and Power BI before any page is built.

**FR.** Le premier total est identique dans Excel et Power BI avant de créer une page.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Importing summary sheets as data.
- Reproducing the workbook layout.

**FR**

- Importer les feuilles de synthèse comme des données.
- Reproduire la mise en page du classeur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Migrate the questions, not the sheets.
>
> **FR.** Migrez les questions, pas les feuilles.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-069](../../04-Excel/prompts/GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe
- [GR-XPB-016](GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
