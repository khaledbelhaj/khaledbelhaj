# GR-CTL-001 · Build a budget from assumptions

### Construire un budget à partir d'hypothèses

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-001)

| Field | Value |
|---|---|
| **ID** | GR-CTL-001 |
| **CATEGORY** | Management Control · Budget and variances |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Build an explainable budget tied to activity, not to last year.

**FR.** Bâtir un budget explicable, relié à l'activité et non à l'année passée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ACTIVITY_DRIVERS}}` | Activity drivers | Facteurs d'activité | Number of parcels, opening hours · Nombre de colis, heures ouvertes |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{SCENARIO_ASSUMPTIONS}}` | Scenario assumptions | Hypothèses de scénarios | Cautious −5%, central 0, high +4% · Prudent −5 %, central 0, haut +4 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build an explainable budget tied to activity, not to last year.

# Data supplied
- Activity drivers: {{ACTIVITY_DRIVERS}}
- Cost structure: {{COST_STRUCTURE}}
- Scenario assumptions: {{SCENARIO_ASSUMPTIONS}}

# Method
1. Choose for each cost the driver that moves it.
2. Separate fixed, variable and stepped.
3. Compute month by month with seasonality.
4. List assumptions with owner and source.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Driver table, monthly budget, assumption register.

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
Bâtir un budget explicable, relié à l'activité et non à l'année passée.

# Données fournies
- Facteurs d'activité : {{ACTIVITY_DRIVERS}}
- Structure des coûts : {{COST_STRUCTURE}}
- Hypothèses de scénarios : {{SCENARIO_ASSUMPTIONS}}

# Méthode
1. Choisis pour chaque charge le facteur qui la fait varier.
2. Sépare fixe, variable et par palier.
3. Calcule mois par mois avec saisonnalité.
4. Liste les hypothèses avec responsable et source.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des facteurs, budget mensuel, registre d'hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Driver table, monthly budget, assumption register.

**FR.** Table des facteurs, budget mensuel, registre d'hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Packaging: 0.42 per parcel × 8,500 parcels = 3,570 in March.

**FR.** Emballage : 0,42 par colis × 8 500 colis = 3 570 en mars.

## VALIDATION · VALIDATION

**EN.** Double the activity: only variable costs double.

**FR.** Doublez l'activité : seules les charges variables doublent.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Applying +3% everywhere.
- Spreading every cost in twelfths.

**FR**

- Appliquer +3 % partout.
- Répartir chaque charge en douzièmes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask "what makes this line move?" Without an answer, the budget is a wish.
>
> **FR.** Demandez « qu'est-ce qui fait bouger cette ligne ? » Sans réponse, le budget est un vœu.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-046](../../04-Excel/prompts/GR-XLS-046.md) · Spread an annual budget by month · Répartir un budget annuel par mois
- [GR-CTL-011](GR-CTL-011.md) · Work out full cost by activity · Chiffrer un coût complet par activité
- [GR-XPB-009](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
