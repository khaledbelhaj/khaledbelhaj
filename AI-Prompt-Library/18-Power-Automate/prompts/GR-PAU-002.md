# GR-PAU-002 · Build an approval flow

### Construire un circuit d'approbation

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-002)

| Field | Value |
|---|---|
| **ID** | GR-PAU-002 |
| **CATEGORY** | Power Automate · Design flows |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Design an approval with thresholds, reminders and absent approver.

**FR.** Concevoir une approbation avec seuils, relances et absence du valideur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{APPROVAL_RULES}}` | Approval rules | Règles d'approbation | Up to 1,000: manager. Above: management · Jusqu'à 1 000 : responsable. Au-delà : direction |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{SCHEDULE_RULES}}` | Schedule rules | Règles de calendrier | 3rd of the month at 7 am, except weekends · Le 3 du mois à 7 h, sauf week-end |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Design an approval with thresholds, reminders and absent approver.

# Data supplied
- Approval rules: {{APPROVAL_RULES}}
- Stakeholders (roles): {{STAKEHOLDERS}}
- Schedule rules: {{SCHEDULE_RULES}}

# Method
1. Turn {{APPROVAL_RULES}} into non-overlapping conditions.
2. Plan reminder, deputy and maximum delay.
3. Record who decided, when and why.
4. Check that nobody approves their own request.

# Rules
- A run lasts 30 days at most, waiting included: plan the reminder before that.
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Threshold table, diagram, messages, log, edge cases.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es concepteur de flux Power Automate qui prévoit la panne.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Concevoir une approbation avec seuils, relances et absence du valideur.

# Données fournies
- Règles d'approbation : {{APPROVAL_RULES}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}
- Règles de calendrier : {{SCHEDULE_RULES}}

# Méthode
1. Traduis {{APPROVAL_RULES}} en conditions sans chevauchement.
2. Prévois rappel, remplaçant et délai maximal.
3. Enregistre qui a décidé, quand et pourquoi.
4. Vérifie que personne n'approuve sa propre demande.

# Règles
- Une exécution dure 30 jours au plus, attente comprise : prévois la relance avant.
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des seuils, schéma, messages, journal, cas limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Threshold table, diagram, messages, log, edge cases.

**FR.** Table des seuils, schéma, messages, journal, cas limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Up to 1,000: manager. Above: management. Reminder on day 3, deputy on day 6.

**FR.** Jusqu'à 1 000 : responsable. Au-delà : direction. Rappel au 3e jour, remplaçant au 6e.

## VALIDATION · VALIDATION

**EN.** Test exactly 1,000 and 1,000.01.

**FR.** Testez exactement 1 000 et 1 000,01.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Letting an unanswered request expire silently.
- Hard-coding the approver's name in the flow.

**FR**

- Laisser une demande sans réponse expirer en silence.
- Écrire le nom du valideur dans le flux.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask: "what happens when they are on leave?" That is the real test.
>
> **FR.** Demandez : « que se passe-t-il s'il est en congé ? ». C'est le vrai test.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-009](GR-PAU-009.md) · Add AI to a flow with control · Ajouter l'IA dans un flux avec contrôle
- [GR-GOV-006](../../21-AI-Governance/prompts/GR-GOV-006.md) · Define where humans must approve · Définir où l'humain doit valider
- [GR-FIN-013](../../09-Finance-Accounting/prompts/GR-FIN-013.md) · Write graduated customer reminders · Rédiger une relance client graduée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
