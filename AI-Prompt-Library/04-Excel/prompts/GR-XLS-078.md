# GR-XLS-078 · Adapt a workbook to an older Excel version

### Adapter un classeur à une ancienne version d'Excel

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-078)

| Field | Value |
|---|---|
| **ID** | GR-XLS-078 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Make a Microsoft 365 file usable in Excel 2016 or 2019.

**FR.** Rendre un fichier Microsoft 365 utilisable en Excel 2016 ou 2019.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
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
Make a Microsoft 365 file usable in Excel 2016 or 2019.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Find functions in {{EXCEL_FORMULAS}} missing from {{EXCEL_VERSION}}.
2. Give the equivalent for each, with a helper column if needed.
3. Flag spilled ranges and slicers concerned.
4. Order the work by dependency.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of cell, function, equivalent, effort.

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
Rendre un fichier Microsoft 365 utilisable en Excel 2016 ou 2019.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Repère dans {{EXCEL_FORMULAS}} les fonctions absentes de {{EXCEL_VERSION}}.
2. Donne pour chacune l'équivalent, avec colonne d'aide si nécessaire.
3. Signale les plages propagées et les segments concernés.
4. Classe le travail par ordre de dépendance.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau cellule, fonction, équivalent, effort.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of cell, function, equivalent, effort.

**FR.** Tableau cellule, fonction, équivalent, effort.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=XLOOKUP(A2,D:D,B:B,"Missing")` becomes `=IFERROR(INDEX(B:B,MATCH(A2,D:D,0)),"Missing")`.

**FR.** `=RECHERCHEX(A2;D:D;B:B;"Absent")` devient `=SIERREUR(INDEX(B:B;EQUIV(A2;D:D;0));"Absent")`.

## VALIDATION · VALIDATION

**EN.** Actually open the file in the older version and force recalculation.

**FR.** Ouvrez vraiment le fichier dans l'ancienne version et forcez le recalcul.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Trusting displayed values: they are the last computed ones.
- Ignoring the _xlfn prefix.

**FR**

- Se fier aux valeurs affichées : ce sont les dernières calculées.
- Ignorer le préfixe _xlfn.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| XLOOKUP | RECHERCHEX | Excel 2021, Microsoft 365 | INDEX and MATCH · INDEX et EQUIV |
| FILTER | FILTRE | Excel 2021, Microsoft 365 | Advanced Filter, or INDEX with AGGREGATE filled down · Filtre avancé, ou INDEX avec AGREGAT recopié vers le bas |
| UNIQUE | UNIQUE | Excel 2021, Microsoft 365 | Remove Duplicates, or a pivot table · Supprimer les doublons, ou tableau croisé |
| LET | LET | Excel 2021, Microsoft 365 | Named helper columns · Colonnes d'aide nommées |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask for each recipient's version before writing the first formula.
>
> **FR.** Demandez la version de chaque destinataire avant d'écrire la première formule.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-069](GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe
- [GR-XPB-045](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-045.md) · Write one comment for a report and a workbook · Écrire le commentaire commun d'un rapport et d'un classeur
- [GR-COP-006](../../15-Microsoft-Copilot/prompts/GR-COP-006.md) · Analyse a table with Copilot in Excel · Analyser un tableau avec Copilot dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
