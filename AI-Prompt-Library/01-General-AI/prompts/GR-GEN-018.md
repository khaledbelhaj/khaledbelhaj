# GR-GEN-018 · Plan a realistic working week

### Planifier une semaine de travail réaliste

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-018)

| Field | Value |
|---|---|
| **ID** | GR-GEN-018 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Spread tasks by importance, duration and available energy.

**FR.** Répartir des tâches selon l'importance, la durée et l'énergie disponible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TASK_LIST}}` | Task list | Liste des tâches | Check the budget (2 h), call S09 (30 min) · Contrôler le budget (2 h), appeler S09 (30 min) |
| `{{AVAILABLE_TIME}}` | Available time | Temps disponible | 3 hours a week · 3 heures par semaine |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spread tasks by importance, duration and available energy.

# Data supplied
- Task list: {{TASK_LIST}}
- Available time: {{AVAILABLE_TIME}}

# Method
1. Estimate each task and add a margin.
2. Spot what can be refused, delegated or reduced.
3. Fill at most 70% of {{AVAILABLE_TIME}}.
4. Plan for losing one day.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Daily table, dropped tasks with reason, fallback plan.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Répartir des tâches selon l'importance, la durée et l'énergie disponible.

# Données fournies
- Liste des tâches : {{TASK_LIST}}
- Temps disponible : {{AVAILABLE_TIME}}

# Méthode
1. Estime chaque tâche et ajoute une marge.
2. Repère ce qui peut être refusé, délégué ou réduit.
3. Remplis au plus 70 % d'{{AVAILABLE_TIME}}.
4. Prévois le plan si un jour saute.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau par jour, tâches écartées avec raison, plan de secours.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Daily table, dropped tasks with reason, fallback plan.

**FR.** Tableau par jour, tâches écartées avec raison, plan de secours.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 31 hours of tasks for 24 available: three tasks to refuse on Monday.

**FR.** 31 heures de tâches pour 24 heures disponibles : trois tâches à refuser dès lundi.

## VALIDATION · VALIDATION

**EN.** Compare planned and actual time on Friday.

**FR.** Comparez durée prévue et réelle vendredi.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Planning eight productive hours a day.
- Forgetting meetings already booked.

**FR**

- Planifier huit heures productives par jour.
- Oublier les réunions déjà fixées.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Put one important thing before 11 am. The rest falls into place.
>
> **FR.** Placez une seule chose importante avant 11 h. Le reste s'arrange autour.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-011](../../17-Automation/prompts/GR-AUT-011.md) · Plan an automated monthly close · Planifier une clôture mensuelle automatisée
- [GR-XLS-088](../../04-Excel/prompts/GR-XLS-088.md) · Build an Excel upskilling plan · Construire un plan de montée en compétence Excel
- [GR-FIN-008](../../09-Finance-Accounting/prompts/GR-FIN-008.md) · Prepare a closing checklist · Préparer la liste de contrôle de clôture

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
