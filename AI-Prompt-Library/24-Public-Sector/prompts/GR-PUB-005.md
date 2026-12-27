# GR-PUB-005 · Track public budget execution

### Suivre l'exécution d'un budget public

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-005)

| Field | Value |
|---|---|
| **ID** | GR-PUB-005 |
| **CATEGORY** | Public Sector · Steer and account |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Compare allocated, committed and paid amounts and spot risks.

**FR.** Comparer crédits ouverts, engagés et payés, et repérer les risques.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{LAST_DATA_DATE}}` | Last data date | Dernière date de données | 2025-09-30 · 2025-09-30 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare allocated, committed and paid amounts and spot risks.

# Data supplied
- Budget data: {{BUDGET_DATA}}
- Actual data: {{ACTUAL_DATA}}
- Last data date: {{LAST_DATA_DATE}}

# Method
1. Separate allocated, committed, authorised, paid.
2. Compute rates and compare with elapsed time.
3. Spot underspending and likely overruns.
4. Suggest transfers or carry-overs to review.

# Rules
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table by line, alerts, questions, decisions to prepare.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es agent public expérimenté, neutre et clair.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comparer crédits ouverts, engagés et payés, et repérer les risques.

# Données fournies
- Données de budget : {{BUDGET_DATA}}
- Données réalisées : {{ACTUAL_DATA}}
- Dernière date de données : {{LAST_DATA_DATE}}

# Méthode
1. Distingue ouvert, engagé, mandaté, payé.
2. Calcule les taux et compare au temps écoulé.
3. Repère sous-consommation et dépassement probable.
4. Propose virements ou reports à examiner.

# Règles
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau par ligne, alertes, questions, décisions à préparer.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table by line, alerts, questions, decisions to prepare.

**FR.** Tableau par ligne, alertes, questions, décisions à préparer.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** End of September: 75% of the time, 48% committed on school maintenance. Risk of lost funds.

**FR.** Fin septembre : 75 % du temps, 48 % engagé sur l'entretien des écoles. Risque de crédits perdus.

## VALIDATION · VALIDATION

**EN.** Paid ≤ authorised ≤ committed ≤ allocated on every line.

**FR.** Payé ≤ mandaté ≤ engagé ≤ ouvert, sur chaque ligne.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing paid and allocated, forgetting committed.
- Spending fast in December.

**FR**

- Comparer payé et ouvert en oubliant l'engagé.
- Dépenser vite en décembre.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An unused budget is sometimes a service not delivered. Ask which.
>
> **FR.** Un crédit non consommé est parfois un service non rendu. Demandez lequel.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PUB-006](GR-PUB-006.md) · Evaluate a public service with data · Évaluer un service public avec des données
- [GR-PUB-004](GR-PUB-004.md) · Write a note to a public decision-maker · Rédiger une note au décideur public
- [GR-CTL-006](../../10-Management-Control/prompts/GR-CTL-006.md) · Prepare a budget discussion · Préparer un dialogue budgétaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
