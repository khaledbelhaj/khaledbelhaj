# GR-XLS-069 · Audit a complex Excel workbook

### Auditer un classeur Excel complexe

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-069)

| Field | Value |
|---|---|
| **ID** | GR-XLS-069 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Management controller, Accountant, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Assess the risks of a critical workbook before relying on it.

**FR.** Évaluer les risques d'un classeur critique avant de s'y fier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{WORKBOOK_DESCRIPTION}}` | Workbook description | Description du classeur | 14 sheets, annual budget, 3 authors · 14 feuilles, budget annuel, 3 auteurs |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Assess the risks of a critical workbook before relying on it.

# Data supplied
- Workbook description: {{WORKBOOK_DESCRIPTION}}
- Excel formulas: {{EXCEL_FORMULAS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Describe how data flows between sheets.
2. Search {{EXCEL_FORMULAS}} for hidden constants, incomplete ranges, broken formulas and external links.
3. Rank each risk by effect on the result.
4. Suggest fixes and tests.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet map, risk table with cell reference, fix plan.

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
Évaluer les risques d'un classeur critique avant de s'y fier.

# Données fournies
- Description du classeur : {{WORKBOOK_DESCRIPTION}}
- Formules Excel : {{EXCEL_FORMULAS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Décris la circulation des données entre les feuilles.
2. Cherche dans {{EXCEL_FORMULAS}} constantes cachées, plages incomplètes, formules rompues, liens externes.
3. Classe chaque risque par effet sur le résultat.
4. Propose corrections et tests.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Carte des feuilles, tableau des risques avec cellule, plan de correction.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet map, risk table with cell reference, fix plan.

**FR.** Carte des feuilles, tableau des risques avec cellule, plan de correction.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Margin sheet, F27: 0.19 hard-coded instead of the rate on the Parameters sheet. Effect: every price from row 27 on.

**FR.** Feuille Marge, F27 : 0,19 écrit en dur au lieu du taux de la feuille Paramètres. Effet : tous les prix à partir de la ligne 27.

## VALIDATION · VALIDATION

**EN.** Check every quoted cell in the workbook.

**FR.** Vérifiez dans le classeur chaque cellule citée.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for an audit without giving the formulas.
- Believing the AI saw hidden sheets.

**FR**

- Demander l'audit sans fournir les formules.
- Croire que l'IA a vu les feuilles masquées.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| FORMULATEXT | FORMULETEXTE | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the column where one formula differs from the others.
>
> **FR.** Commencez par la colonne où une seule formule diffère des autres.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-003](../../16-AI-Agents/prompts/GR-AGT-003.md) · Excel auditor agent · Agent auditeur de classeurs Excel
- [GR-XPB-001](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-PAU-008](../../18-Power-Automate/prompts/GR-PAU-008.md) · Audit a team's flows · Auditer les flux d'une équipe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
