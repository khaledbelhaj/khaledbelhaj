# GR-DAX-012 · Analyse customer cohorts

### Analyser les cohortes de clients

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-012)

| Field | Value |
|---|---|
| **ID** | GR-DAX-012 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Measure how many customers come back month after month, by arrival month.

**FR.** Mesurer combien de clients reviennent, mois après mois, selon leur mois d'arrivée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{ACTIVITY_DEFINITION}}` | Definition of activity | Définition de l'activité | At least one order in 12 months · Au moins une commande sur 12 mois |
| `{{COHORT_GRAIN}}` | Cohort grain | Maille des cohortes | Month of first order · Mois de première commande |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure how many customers come back month after month, by arrival month.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Definition of activity: {{ACTIVITY_DEFINITION}}
- Cohort grain: {{COHORT_GRAIN}}

# Method
1. Set each customer's arrival month using {{ACTIVITY_DEFINITION}}.
2. Build the "months since arrival" axis at {{COHORT_GRAIN}} grain.
3. Write active customers and retention rate measures.
4. Hide cells whose period has not elapsed yet.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Axis table, column and measures, matrix settings, reading of one row.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Mesurer combien de clients reviennent, mois après mois, selon leur mois d'arrivée.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Définition de l'activité : {{ACTIVITY_DEFINITION}}
- Maille des cohortes : {{COHORT_GRAIN}}

# Méthode
1. Fixe le mois d'arrivée de chaque client selon {{ACTIVITY_DEFINITION}}.
2. Construis l'axe « mois depuis l'arrivée » au grain {{COHORT_GRAIN}}.
3. Écris les mesures clients actifs et taux de rétention.
4. Masque les cellules dont la période n'est pas encore écoulée.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table d'axe, colonne et mesures, réglage de la matrice, lecture d'une ligne.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Axis table, column and measures, matrix settings, reading of one row.

**FR.** Table d'axe, colonne et mesures, réglage de la matrice, lecture d'une ligne.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** January cohort: 40 customers, 18 active three months later, 45% retention.

**FR.** Cohorte de janvier : 40 clients, 18 actifs trois mois plus tard, rétention 45 %.

## VALIDATION · VALIDATION

**EN.** Month 0 equals 100% for every cohort, by construction.

**FR.** Le mois 0 vaut 100 % pour toutes les cohortes, par construction.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading a blank cell as zero retention.
- Using account creation date instead of first purchase.

**FR**

- Lire une cellule vide comme une rétention nulle.
- Prendre la date de création du compte au lieu du premier achat.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Read cohorts diagonally: a drop in the same calendar month for all of them points to an incident, not to loyalty.
>
> **FR.** Lisez les cohortes en diagonale : une baisse le même mois calendaire pour toutes signale un incident, pas un défaut de fidélité.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SAL-004](../../12-Sales-Marketing/prompts/GR-SAL-004.md) · Detect customers at risk of leaving · Détecter les clients qui risquent de partir
- [GR-DAX-014](GR-DAX-014.md) · Measure customer retention and churn · Mesurer la rétention et l'attrition clients
- [GR-XLS-046](../../04-Excel/prompts/GR-XLS-046.md) · Spread an annual budget by month · Répartir un budget annuel par mois

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
