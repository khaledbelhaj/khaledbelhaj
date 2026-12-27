# GR-COP-006 · Analyse a table with Copilot in Excel

### Analyser un tableau avec Copilot dans Excel

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-006)

| Field | Value |
|---|---|
| **ID** | GR-COP-006 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Get a verifiable analysis of a named table inside the workbook.

**FR.** Obtenir dans le classeur une analyse vérifiable d'un tableau nommé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_NAME}}` | Table name | Nom du tableau | tblSales · tblSales |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a verifiable analysis of a named table inside the workbook.

# Data supplied
- Table name: {{TABLE_NAME}}
- Business questions: {{BUSINESS_QUESTIONS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Work on table {{TABLE_NAME}} only.
2. State the columns used and rows excluded.
3. Create results on a new sheet with visible formulas.
4. Add a total check.

# Rules
- Do not change the source sheet. Edits apply directly: save a copy first.
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
New sheet, formulas, check, list of assumptions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir dans le classeur une analyse vérifiable d'un tableau nommé.

# Données fournies
- Nom du tableau : {{TABLE_NAME}}
- Questions métier : {{BUSINESS_QUESTIONS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Travaille sur le tableau {{TABLE_NAME}} uniquement.
2. Annonce les colonnes utilisées et les lignes exclues.
3. Crée les résultats dans une nouvelle feuille, avec formules visibles.
4. Ajoute un contrôle du total.

# Règles
- Ne modifie pas la feuille source. Les modifications s'appliquent directement : enregistre une copie avant.
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Nouvelle feuille, formules, contrôle, liste des hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** New sheet, formulas, check, list of assumptions.

**FR.** Nouvelle feuille, formules, contrôle, liste des hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Sales by region with SUMIFS. Check: total equal to the net_amount column.

**FR.** Ventes par région avec SOMME.SI.ENS. Contrôle : total égal à la colonne net_amount.

## VALIDATION · VALIDATION

**EN.** Click three cells: is the formula what you expect?

**FR.** Cliquez dans trois cellules : la formule est-elle celle attendue ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Leaving manual calculation on.
- Accepting pasted values without formulas.

**FR**

- Garder le calcul manuel activé.
- Accepter des valeurs collées sans formule.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Demand formulas, not results. A formula can be checked.
>
> **FR.** Exigez des formules, pas des résultats. Une formule se vérifie.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-083](../../04-Excel/prompts/GR-XLS-083.md) · Ask Copilot in Excel properly · Bien demander à Copilot dans Excel
- [GR-XPB-042](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-042.md) · Split work between Copilot in Excel and in Power BI · Répartir le travail entre Copilot Excel et Copilot Power BI
- [GR-XPB-028](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-028.md) · Prepare a reliable source workbook · Préparer un classeur source fiable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
