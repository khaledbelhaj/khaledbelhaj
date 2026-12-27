# GR-XPB-043 · Have a second AI review a migration

### Faire relire une migration par une seconde IA

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-043)

| Field | Value |
|---|---|
| **ID** | GR-XPB-043 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Cross two independent analyses to spot omissions.

**FR.** Croiser deux analyses indépendantes pour repérer les oublis.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Cross two independent analyses to spot omissions.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Measure list: {{MEASURE_LIST}}

# Method
1. Ask the model to act as a reviewer without seeing the first opinion.
2. Compare Excel rules and measures one by one.
3. Sort disagreements: certain error, to test, style.
4. Write the deciding test.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of rule, opinion, disagreement, test.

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
Croiser deux analyses indépendantes pour repérer les oublis.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Liste des mesures : {{MEASURE_LIST}}

# Méthode
1. Demande au modèle d'agir en relecteur sans voir l'avis du premier.
2. Compare règles d'Excel et mesures, une par une.
3. Classe les désaccords : erreur certaine, à tester, style.
4. Écris le test qui tranche.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau règle, avis, désaccord, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of rule, opinion, disagreement, test.

**FR.** Tableau règle, avis, désaccord, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** The reviewer notes that the measure ignores credit notes. Test: a month with a 500 credit note.

**FR.** Le relecteur note que la mesure ignore les avoirs. Test : un mois avec un avoir de 500.

## VALIDATION · VALIDATION

**EN.** Each disagreement is settled by a figure, not a vote.

**FR.** Chaque désaccord est tranché par un chiffre, pas par un vote.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing the first answer to the reviewer.
- Believing that two agreeing AIs are right.

**FR**

- Montrer la première réponse au relecteur.
- Croire que deux IA d'accord ont raison.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Two AIs can make the same mistake. Data does not vote.
>
> **FR.** Deux IA peuvent se tromper pareil. La donnée, elle, ne vote pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-019](../../02-Prompt-Engineering/prompts/GR-ENG-019.md) · Have an answer checked in a second pass · Faire vérifier une réponse par une seconde passe
- [GR-XPB-041](GR-XPB-041.md) · Prepare a migration with AI without sharing your data · Faire préparer une migration par une IA sans lui donner vos données
- [GR-XLS-084](../../04-Excel/prompts/GR-XLS-084.md) · Verify an AI-made analysis in Excel · Vérifier une analyse produite par une IA dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
