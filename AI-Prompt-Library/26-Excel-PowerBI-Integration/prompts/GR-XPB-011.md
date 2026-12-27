# GR-XPB-011 · Generate migration documentation

### Générer la documentation d'une migration

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-011)

| Field | Value |
|---|---|
| **ID** | GR-XPB-011 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Keep a record of rules carried over, changed or dropped.

**FR.** Garder la trace des règles reprises, modifiées ou abandonnées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Keep a record of rules carried over, changed or dropped.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Measure list: {{MEASURE_LIST}}
- Known issues: {{KNOWN_ISSUES}}

# Method
1. Map each Excel rule to its equivalent in the model.
2. Justify each changed or dropped rule.
3. Include {{KNOWN_ISSUES}} and their decision.
4. Prepare the business sign-off page.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of rule, before, after, decision, approver, date.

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
Garder la trace des règles reprises, modifiées ou abandonnées.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Liste des mesures : {{MEASURE_LIST}}
- Problèmes connus : {{KNOWN_ISSUES}}

# Méthode
1. Associe chaque règle d'Excel à son équivalent dans le modèle.
2. Justifie chaque règle changée ou supprimée.
3. Intègre {{KNOWN_ISSUES}} et leur décision.
4. Prépare la page de validation par le métier.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau règle, avant, après, décision, valideur, date.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of rule, before, after, decision, approver, date.

**FR.** Tableau règle, avant, après, décision, valideur, date.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Rule 12: rounding per row in Excel, on the total in Power BI. Annual gap of 3.40 accepted on 4 March.

**FR.** Règle 12 : arrondi par ligne dans Excel, au total dans Power BI. Écart annuel de 3,40 accepté le 4 mars.

## VALIDATION · VALIDATION

**EN.** No Excel rule without a row in the table.

**FR.** Aucune règle d'Excel sans ligne dans le tableau.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Documenting after the switch.
- Writing "fixed" without saying what.

**FR**

- Documenter après la bascule.
- Noter « corrigé » sans dire quoi.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** This document matters most the day someone brings back the old file.
>
> **FR.** Ce document sert surtout le jour où quelqu'un ressort l'ancien fichier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-014](GR-XPB-014.md) · Prepare acceptance testing for a migration · Préparer la recette fonctionnelle d'une migration
- [GR-XPB-041](GR-XPB-041.md) · Prepare a migration with AI without sharing your data · Faire préparer une migration par une IA sans lui donner vos données
- [GR-EXE-012](../../25-Executive-Management/prompts/GR-EXE-012.md) · Keep a decision log · Tenir un journal de décisions

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
