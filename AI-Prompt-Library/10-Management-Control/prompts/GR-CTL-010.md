# GR-CTL-010 · Analyse a cost centre

### Analyser les coûts d'un centre de responsabilité

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-010)

| Field | Value |
|---|---|
| **ID** | GR-CTL-010 |
| **CATEGORY** | Management Control · Costs and profitability |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Understand a cost centre: level, trend, driver and room to act.

**FR.** Comprendre un centre de coûts : niveau, évolution, facteur et marge d'action.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{ACTIVITY_DRIVERS}}` | Activity drivers | Facteurs d'activité | Number of parcels, opening hours · Nombre de colis, heures ouvertes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand a cost centre: level, trend, driver and room to act.

# Data supplied
- Actual data: {{ACTUAL_DATA}}
- Budget data: {{BUDGET_DATA}}
- Activity drivers: {{ACTIVITY_DRIVERS}}

# Method
1. Sort costs: imposed, committed, chosen.
2. Relate cost to activity.
3. Separate volume and efficiency effects.
4. Suggest three actions within the manager's power.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Centre sheet, unit cost, effects, actions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es contrôleur de gestion qui relie chaque écart à une action.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comprendre un centre de coûts : niveau, évolution, facteur et marge d'action.

# Données fournies
- Données réalisées : {{ACTUAL_DATA}}
- Données de budget : {{BUDGET_DATA}}
- Facteurs d'activité : {{ACTIVITY_DRIVERS}}

# Méthode
1. Classe les charges : subies, engagées, décidées.
2. Rapporte le coût à l'activité.
3. Sépare effet de volume et d'efficacité.
4. Propose trois actions dans le pouvoir du responsable.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche du centre, coût unitaire, effets, actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Centre sheet, unit cost, effects, actions.

**FR.** Fiche du centre, coût unitaire, effets, actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Marketing: 398,103 against 375,600 planned (+6.0%). Advertising explains almost all of it.

**FR.** Marketing : 398 103 pour 375 600 prévus (+6,0 %). La publicité explique presque tout.

## VALIDATION · VALIDATION

**EN.** Total centre costs = accounting.

**FR.** Total des charges du centre = comptabilité.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Judging a manager on an imposed cost.
- Forgetting that activity changed.

**FR**

- Juger un responsable sur un coût imposé.
- Oublier que l'activité a changé.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask managers what they can change alone. The rest is another discussion.
>
> **FR.** Demandez au responsable ce qu'il peut changer seul. Le reste est une autre discussion.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-011](GR-CTL-011.md) · Work out full cost by activity · Chiffrer un coût complet par activité
- [GR-CTL-008](GR-CTL-008.md) · Measure the productivity of an activity · Mesurer la productivité d'une activité
- [GR-AGT-024](../../16-AI-Agents/prompts/GR-AGT-024.md) · Estimate an agent's cost and value · Estimer le coût et la valeur d'un agent

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
