# GR-PRJ-003 · Build a schedule with a critical path

### Construire un planning avec chemin critique

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-003)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-003 |
| **CATEGORY** | Project Management · Launch and plan |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Estimate a credible end date and the tasks with no slack.

**FR.** Estimer une date de fin crédible et les tâches sans marge.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TASK_LIST}}` | Task list | Liste des tâches | Check the budget (2 h), call S09 (30 min) · Contrôler le budget (2 h), appeler S09 (30 min) |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{HOLIDAY_LIST}}` | Public holidays | Jours fériés | 2026-01-01, 2026-01-14, 2026-03-20 · 2026-01-01, 2026-01-14, 2026-03-20 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Estimate a credible end date and the tasks with no slack.

# Data supplied
- Task list: {{TASK_LIST}}
- Team skills: {{TEAM_SKILLS}}
- Public holidays: {{HOLIDAY_LIST}}

# Method
1. Give each task a low, likely and high duration.
2. Establish real dependencies.
3. Compute the critical path and slack.
4. Suggest where to place a visible reserve.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Task table, critical path, date range, reserve.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es chef de projet expérimenté qui rend les risques visibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Estimer une date de fin crédible et les tâches sans marge.

# Données fournies
- Liste des tâches : {{TASK_LIST}}
- Compétences de l'équipe : {{TEAM_SKILLS}}
- Jours fériés : {{HOLIDAY_LIST}}

# Méthode
1. Donne pour chaque tâche une durée basse, probable et haute.
2. Établis les dépendances réelles.
3. Calcule le chemin critique et les marges.
4. Propose où placer une réserve visible.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des tâches, chemin critique, date en fourchette, réserve.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Task table, critical path, date range, reserve.

**FR.** Tableau des tâches, chemin critique, date en fourchette, réserve.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** End between 12 and 26 May. Critical: data access, model, acceptance.

**FR.** Fin entre le 12 et le 26 mai. Critique : accès aux données, modèle, recette.

## VALIDATION · VALIDATION

**EN.** One day added to a critical task moves the end by one day.

**FR.** Un jour ajouté à une tâche critique décale la fin d'un jour.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Giving a single date.
- Forgetting approval times.

**FR**

- Donner une date unique.
- Oublier les délais de validation.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Approvals can take longer than the work. Schedule them as tasks.
>
> **FR.** Les validations prennent plus de temps que le travail. Planifiez-les comme des tâches.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-011](../../17-Automation/prompts/GR-AUT-011.md) · Plan an automated monthly close · Planifier une clôture mensuelle automatisée
- [GR-HRM-009](../../11-Human-Resources/prompts/GR-HRM-009.md) · Build an annual training plan · Construire un plan de formation annuel
- [GR-XLS-016](../../04-Excel/prompts/GR-XLS-016.md) · Create an automatic calendar or schedule · Créer un calendrier ou planning automatique

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
