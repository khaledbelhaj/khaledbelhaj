# GR-CTL-008 · Measure the productivity of an activity

### Mesurer la productivité d'une activité

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-008)

| Field | Value |
|---|---|
| **ID** | GR-CTL-008 |
| **CATEGORY** | Management Control · Costs and profitability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Know whether a cost increase comes from volume handled or from lost efficiency.

**FR.** Savoir si une hausse de coût vient du volume traité ou d'une perte d'efficacité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{ACTIVITY_DRIVERS}}` | Activity drivers | Facteurs d'activité | Number of parcels, opening hours · Nombre de colis, heures ouvertes |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know whether a cost increase comes from volume handled or from lost efficiency.

# Data supplied
- Actual data: {{ACTUAL_DATA}}
- Activity drivers: {{ACTIVITY_DRIVERS}}
- Reference period: {{PERIOD_REFERENCE}}

# Method
1. Choose one simple output unit from {{ACTIVITY_DRIVERS}}.
2. Compute units per hour for both periods.
3. Split hours due to volume from hours due to efficiency.
4. Look for what changed in the work: complexity, tool, team.

# Rules
- Analyse the activity, never one person's productivity.
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two-period table, hours breakdown, questions for the team.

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
Savoir si une hausse de coût vient du volume traité ou d'une perte d'efficacité.

# Données fournies
- Données réalisées : {{ACTUAL_DATA}}
- Facteurs d'activité : {{ACTIVITY_DRIVERS}}
- Période de référence : {{PERIOD_REFERENCE}}

# Méthode
1. Choisis dans {{ACTIVITY_DRIVERS}} une unité de production simple.
2. Calcule unités par heure pour les deux périodes.
3. Sépare heures dues au volume et heures dues à l'efficacité.
4. Cherche ce qui a changé dans le travail : complexité, outil, équipe.

# Règles
- Analyse l'activité, jamais la productivité d'une personne.
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des deux périodes, décomposition des heures, questions à l'équipe.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two-period table, hours breakdown, questions for the team.

**FR.** Tableau des deux périodes, décomposition des heures, questions à l'équipe.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 12,000 orders in 3,000 h, then 12,600 in 3,360 h: from 4.00 to 3.75 an hour. Volume: +150 h. Efficiency: +210 h.

**FR.** 12 000 commandes en 3 000 h, puis 12 600 en 3 360 h : de 4,00 à 3,75 par heure. Volume : +150 h. Efficacité : +210 h.

## VALIDATION · VALIDATION

**EN.** Volume + efficiency = total change in hours.

**FR.** Volume + efficacité = variation totale des heures.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing costs without looking at volume.
- Choosing a unit whose meaning changes from month to month.

**FR**

- Comparer des coûts sans regarder le volume.
- Choisir une unité qui change de sens d'un mois à l'autre.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask the team what slows them down before showing the figure.
>
> **FR.** Demandez à l'équipe ce qui la ralentit avant de montrer le chiffre.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-011](GR-CTL-011.md) · Work out full cost by activity · Chiffrer un coût complet par activité
- [GR-CTL-010](GR-CTL-010.md) · Analyse a cost centre · Analyser les coûts d'un centre de responsabilité
- [GR-XLS-056](../../04-Excel/prompts/GR-XLS-056.md) · Compute SLA compliance · Calculer un respect de délai (SLA)

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
