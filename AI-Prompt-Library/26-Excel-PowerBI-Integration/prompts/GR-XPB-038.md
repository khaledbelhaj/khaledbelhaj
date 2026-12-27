# GR-XPB-038 · Consolidate Excel budgets into a model

### Consolider des budgets saisis dans Excel vers un modèle

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-038)

| Field | Value |
|---|---|
| **ID** | GR-XPB-038 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Handle several budget contributors, versions and approvals.

**FR.** Gérer plusieurs contributeurs, versions et validations de budget.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Handle several budget contributors, versions and approvals.

# Data supplied
- Budget data: {{BUDGET_DATA}}
- User profiles: {{USER_PROFILES}}
- Closing date: {{CLOSING_DATE}}

# Method
1. Design the input template with closed lists and checks.
2. Define states: draft, submitted, approved.
3. Load approved versions only.
4. Build the tracking board before {{CLOSING_DATE}}.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Template, state rules, query, tracking board.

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
Gérer plusieurs contributeurs, versions et validations de budget.

# Données fournies
- Données de budget : {{BUDGET_DATA}}
- Profils d'utilisateurs : {{USER_PROFILES}}
- Date de clôture : {{CLOSING_DATE}}

# Méthode
1. Conçois le modèle de saisie avec listes fermées et contrôles.
2. Définis états : brouillon, soumis, validé.
3. Charge seulement les versions validées.
4. Construis le tableau de suivi avant {{CLOSING_DATE}}.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Modèle, règles d'état, requête, tableau de suivi.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Template, state rules, query, tracking board.

**FR.** Modèle, règles d'état, requête, tableau de suivi.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 6 departments: 4 approved, 1 submitted, 1 draft. Total shown as "partial, 4 of 6".

**FR.** 6 services : 4 validés, 1 soumis, 1 brouillon. Total affiché « partiel, 4 sur 6 ».

## VALIDATION · VALIDATION

**EN.** An edited draft does not appear in the total.

**FR.** Un brouillon modifié n'apparaît pas dans le total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing a partial total without saying so.
- Letting departments add accounts.

**FR**

- Afficher un total partiel sans le dire.
- Laisser les services ajouter des comptes.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The word "partial" next to the total prevents a decision made too early.
>
> **FR.** Le mot « partiel » à côté du total évite une décision prise trop tôt.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-044](../../04-Excel/prompts/GR-XLS-044.md) · Consolidate budgets from several departments · Consolider les budgets de plusieurs services
- [GR-XPB-009](GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète
- [GR-EXE-003](../../25-Executive-Management/prompts/GR-EXE-003.md) · Prepare a board meeting · Préparer un conseil d'administration

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
