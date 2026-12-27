# GR-XLS-072 · Speed up a slow workbook

### Accélérer un classeur lent

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-072)

| Field | Value |
|---|---|
| **ID** | GR-XLS-072 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Find what slows calculation and fix it in the right order.

**FR.** Trouver ce qui ralentit le calcul et corriger dans le bon ordre.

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
Find what slows calculation and fix it in the right order.

# Data supplied
- Workbook description: {{WORKBOOK_DESCRIPTION}}
- Excel formulas: {{EXCEL_FORMULAS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Look for volatile functions, whole columns, mass lookups and stacked conditional formats.
2. Rank by likely effect.
3. Suggest a fix for each.
4. Give a simple way to measure.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of cause, place, fix, order; measuring method.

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
Trouver ce qui ralentit le calcul et corriger dans le bon ordre.

# Données fournies
- Description du classeur : {{WORKBOOK_DESCRIPTION}}
- Formules Excel : {{EXCEL_FORMULAS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Cherche fonctions volatiles, colonnes entières, recherches en masse, mises en forme conditionnelles empilées.
2. Classe par effet probable.
3. Propose la correction de chacune.
4. Donne une méthode de mesure simple.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau cause, emplacement, correction, ordre ; méthode de mesure.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of cause, place, fix, order; measuring method.

**FR.** Tableau cause, emplacement, correction, ordre ; méthode de mesure.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 8,000 OFFSET recalculated at every entry: replace with INDEX or a structured table.

**FR.** 8 000 DECALER recalculés à chaque saisie : remplacer par INDEX ou un tableau structuré.

## VALIDATION · VALIDATION

**EN.** Time a full recalculation (Ctrl+Alt+F9) before and after.

**FR.** Chronométrez un recalcul complet (Ctrl+Alt+F9) avant et après.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Switching to manual calculation and forgetting it.
- Buying memory before looking at formulas.

**FR**

- Passer en calcul manuel et l'oublier.
- Acheter de la mémoire avant de regarder les formules.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| OFFSET | DECALER | Excel 2016 or earlier | Available · Disponible |
| INDEX | INDEX | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Press Ctrl+End: if Excel sends you to XFD1048576, you have found part of the problem.
>
> **FR.** Vérifiez Ctrl+Fin : si Excel vous envoie en XFD1048576, vous avez trouvé une partie du problème.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-007](../../18-Power-Automate/prompts/GR-PAU-007.md) · Speed up a slow flow · Accélérer un flux trop lent
- [GR-DAX-004](../../06-DAX/prompts/GR-DAX-004.md) · Speed up a slow DAX measure · Optimiser une mesure DAX lente
- [GR-AUT-003](../../17-Automation/prompts/GR-AUT-003.md) · Modernise a slow macro · Moderniser une macro lente

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
