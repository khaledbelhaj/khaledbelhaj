# GR-XPB-027 · Estimate an Excel to Power BI migration

### Chiffrer une migration Excel vers Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-027)

| Field | Value |
|---|---|
| **ID** | GR-XPB-027 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Estimate workload, risks and order from observable elements.

**FR.** Estimer charge, risques et ordre des travaux à partir d'éléments observables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{WORKBOOK_DESCRIPTION}}` | Workbook description | Description du classeur | 14 sheets, annual budget, 3 authors · 14 feuilles, budget annuel, 3 auteurs |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Estimate workload, risks and order from observable elements.

# Data supplied
- Workbook description: {{WORKBOOK_DESCRIPTION}}
- Excel formulas: {{EXCEL_FORMULAS}}
- Team skills: {{TEAM_SKILLS}}

# Method
1. Count sources, rules, screens and exceptions.
2. Give a range per batch with assumptions.
3. Isolate what could double the workload.
4. Suggest a first batch deliverable in two weeks.

# Rules
- An estimate is a range, never a single number.
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of batch, low, high, assumption, risk; first batch.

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
Estimer charge, risques et ordre des travaux à partir d'éléments observables.

# Données fournies
- Description du classeur : {{WORKBOOK_DESCRIPTION}}
- Formules Excel : {{EXCEL_FORMULAS}}
- Compétences de l'équipe : {{TEAM_SKILLS}}

# Méthode
1. Compte sources, règles, écrans et exceptions.
2. Donne une fourchette par lot et les hypothèses.
3. Isole ce qui peut faire doubler la charge.
4. Propose un premier lot livrable en deux semaines.

# Règles
- Une estimation est une fourchette, jamais un chiffre unique.
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau lot, bas, haut, hypothèse, risque ; premier lot.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of batch, low, high, assumption, risk; first batch.

**FR.** Tableau lot, bas, haut, hypothèse, risque ; premier lot.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Data 3 to 5 days, measures 4 to 7, pages 3 to 4, testing 3 to 6. Risk: rules known by a single person.

**FR.** Données 3 à 5 jours, mesures 4 à 7, pages 3 à 4, recette 3 à 6. Risque : règles connues d'une seule personne.

## VALIDATION · VALIDATION

**EN.** Compare with actuals after the first batch and adjust the rest.

**FR.** Comparez au réel après le premier lot et corrigez la suite.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting testing.
- Estimating without opening the workbook.

**FR**

- Oublier la recette.
- Chiffrer sans avoir ouvert le classeur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Time goes into exceptions, not screens. Count the "except when".
>
> **FR.** Le temps part dans les exceptions, pas dans les écrans. Comptez les « sauf si ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-024](../../16-AI-Agents/prompts/GR-AGT-024.md) · Estimate an agent's cost and value · Estimer le coût et la valeur d'un agent
- [GR-HRM-004](../../11-Human-Resources/prompts/GR-HRM-004.md) · Analyse headcount and needs · Analyser les effectifs et les besoins
- [GR-PRJ-003](../../22-Project-Management/prompts/GR-PRJ-003.md) · Build a schedule with a critical path · Construire un planning avec chemin critique

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
