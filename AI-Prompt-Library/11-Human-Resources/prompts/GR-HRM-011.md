# GR-HRM-011 · Organise a newcomer's onboarding

### Organiser l'intégration d'un nouvel arrivant

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-011)

| Field | Value |
|---|---|
| **ID** | GR-HRM-011 |
| **CATEGORY** | Human Resources · Act and support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Plan the first 30 days with contacts, access and first results.

**FR.** Prévoir les 30 premiers jours avec contacts, accès et premiers résultats.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{JOB_DESCRIPTION}}` | Job description | Description du poste | Data analyst, team of 4 · Analyste de données, équipe de 4 |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{APPROVED_TOOLS}}` | Approved tools | Outils approuvés | Copilot Chat with a work account · Copilot Chat avec compte professionnel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Plan the first 30 days with contacts, access and first results.

# Data supplied
- Job description: {{JOB_DESCRIPTION}}
- Team skills: {{TEAM_SKILLS}}
- Approved tools: {{APPROVED_TOOLS}}

# Method
1. List what must be ready before arrival.
2. Spread discoveries and useful tasks over four weeks.
3. Name a human contact outside the hierarchy.
4. Plan three short check-ins and their questions.

# Rules
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Pre-arrival list, calendar, first task, questions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable RH attentif à l'équité et à la confidentialité.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Prévoir les 30 premiers jours avec contacts, accès et premiers résultats.

# Données fournies
- Description du poste : {{JOB_DESCRIPTION}}
- Compétences de l'équipe : {{TEAM_SKILLS}}
- Outils approuvés : {{APPROVED_TOOLS}}

# Méthode
1. Liste ce qui doit être prêt avant l'arrivée.
2. Répartis découvertes et tâches utiles sur quatre semaines.
3. Désigne un repère humain hors hiérarchie.
4. Prévois trois points courts et leurs questions.

# Règles
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Liste avant arrivée, calendrier, première tâche, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Pre-arrival list, calendar, first task, questions.

**FR.** Liste avant arrivée, calendrier, première tâche, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Day 3: fix a small real error in a report. A first visible result.

**FR.** Jour 3 : corriger une petite erreur réelle dans un rapport. Un premier résultat visible.

## VALIDATION · VALIDATION

**EN.** Equipment and access work on the first morning.

**FR.** Le matériel et les accès fonctionnent le premier matin.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Five days of presentations.
- Forgetting the person after week one.

**FR**

- Cinq jours de présentations.
- Oublier la personne après la première semaine.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask at the end of the month: "what surprised you?". Those answers are gold.
>
> **FR.** Demandez à la fin du mois : « qu'est-ce qui vous a surpris ? ». Ces réponses sont en or.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-011](../../17-Automation/prompts/GR-AUT-011.md) · Plan an automated monthly close · Planifier une clôture mensuelle automatisée
- [GR-GEN-018](../../01-General-AI/prompts/GR-GEN-018.md) · Plan a realistic working week · Planifier une semaine de travail réaliste
- [GR-DAX-012](../../06-DAX/prompts/GR-DAX-012.md) · Analyse customer cohorts · Analyser les cohortes de clients

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
