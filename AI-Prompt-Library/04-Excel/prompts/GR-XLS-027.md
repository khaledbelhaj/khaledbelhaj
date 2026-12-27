# GR-XLS-027 · Read a PivotTable from a report

### Lire un tableau croisé depuis un rapport

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-027)

| Field | Value |
|---|---|
| **ID** | GR-XLS-027 |
| **CATEGORY** | Excel · PivotTables and Power Pivot |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Feed a formatted page with PivotTable values without fragile references.

**FR.** Alimenter une page mise en forme avec des valeurs de tableau croisé, sans références fragiles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_LAYOUT}}` | Report layout | Disposition du rapport | Title, 4 cards, 2 charts, 1 table · Titre, 4 cartes, 2 graphiques, 1 tableau |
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
Feed a formatted page with PivotTable values without fragile references.

# Data supplied
- Report layout: {{REPORT_LAYOUT}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Find the cells to feed in {{REPORT_LAYOUT}}.
2. Write GETPIVOTDATA formulas with criteria in cells.
3. Handle items missing in a month.
4. Compare with SUMIFS and recommend.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, missing item handling, recommendation.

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
Alimenter une page mise en forme avec des valeurs de tableau croisé, sans références fragiles.

# Données fournies
- Disposition du rapport : {{REPORT_LAYOUT}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Repère dans {{REPORT_LAYOUT}} les cellules à alimenter.
2. Écris les formules LIREDONNEESTABCROISDYNAMIQUE avec critères en cellule.
3. Gère les éléments absents d'un mois.
4. Compare avec SOMME.SI.ENS et recommande.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, gestion des absences, recommandation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, missing item handling, recommendation.

**FR.** Formules, gestion des absences, recommandation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=IFERROR(GETPIVOTDATA("amount",$A$3,"cost_center",B5,"account",C$4),0)`

**FR.** `=SIERREUR(LIREDONNEESTABCROISDYNAMIQUE("amount";$A$3;"cost_center";B5;"account";C$4);0)`

## VALIDATION · VALIDATION

**EN.** Change the PivotTable field order: the report stays right.

**FR.** Changez l'ordre des champs du tableau croisé : le rapport reste juste.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Pointing to =B7 in a PivotTable that moves.
- Hiding a label error under a 0.

**FR**

- Pointer =B7 dans un tableau croisé qui bouge.
- Cacher une erreur de libellé sous un 0.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| GETPIVOTDATA | LIREDONNEESTABCROISDYNAMIQUE | Excel 2016 or earlier | Available · Disponible |
| IFERROR | SIERREUR | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Here 0 may mean "typo". Add a total check.
>
> **FR.** Ici, 0 peut vouloir dire « faute de frappe ». Ajoutez un contrôle du total.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-024](GR-XLS-024.md) · Design a PivotTable that answers a question · Concevoir un tableau croisé qui répond à une question
- [GR-XPB-017](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-017.md) · Write CUBE formulas on a Power BI model · Écrire des formules CUBE sur un modèle Power BI
- [GR-XPB-016](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
