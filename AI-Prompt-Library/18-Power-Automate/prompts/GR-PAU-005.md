# GR-PAU-005 · Send useful alerts from data

### Envoyer des alertes utiles depuis des données

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-005)

| Field | Value |
|---|---|
| **ID** | GR-PAU-005 |
| **CATEGORY** | Power Automate · Design flows |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Warn the right person once, with the action to take.

**FR.** Prévenir la bonne personne une seule fois, avec l'action à faire.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{THRESHOLD_TABLE}}` | Threshold table | Table des seuils | Green ≥ 95%, amber ≥ 90%, red below · Vert ≥ 95 %, orange ≥ 90 %, rouge en dessous |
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
Warn the right person once, with the action to take.

# Data supplied
- Threshold table: {{THRESHOLD_TABLE}}
- Stakeholders (roles): {{STAKEHOLDERS}}
- Schedule rules: {{SCHEDULE_RULES}}

# Method
1. Define the condition and the back-to-normal condition.
2. Group alerts on the same topic.
3. Write the message: fact, gap, action, link.
4. Store the state to avoid repetition.

# Rules
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rules, message template, state memory, calendar, tests.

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
Prévenir la bonne personne une seule fois, avec l'action à faire.

# Données fournies
- Table des seuils : {{THRESHOLD_TABLE}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}
- Règles de calendrier : {{SCHEDULE_RULES}}

# Méthode
1. Définis la condition et la condition de retour à la normale.
2. Regroupe les alertes du même sujet.
3. Écris le message : fait, écart, action, lien.
4. Mémorise l'état pour ne pas répéter.

# Règles
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Règles, message type, mémoire d'état, calendrier, tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rules, message template, state memory, calendar, tests.

**FR.** Règles, message type, mémoire d'état, calendrier, tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "I042 stock at 0 since yesterday. Supplier lead time: see sheet. Order today?"

**FR.** « Stock I042 à 0 depuis hier. Délai du fournisseur : voir fiche. Commander aujourd'hui ? »

## VALIDATION · VALIDATION

**EN.** A situation lasting ten days produces one alert, not ten.

**FR.** Une situation qui dure dix jours produit une alerte, pas dix.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Notifying the whole team.
- Sending a 200-row table.

**FR**

- Prévenir toute l'équipe.
- Envoyer un tableau de 200 lignes.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Measure alerts followed by an action. Below half, review the thresholds.
>
> **FR.** Mesurez les alertes suivies d'une action. Sous la moitié, revoyez les seuils.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GOV-005](../../21-AI-Governance/prompts/GR-GOV-005.md) · Keep a register of AI uses · Tenir un registre des usages d'IA
- [GR-DAT-006](../../08-Data-Analysis/prompts/GR-DAT-006.md) · Design an honest before-and-after test · Concevoir un test avant et après honnête
- [GR-FIN-021](../../09-Finance-Accounting/prompts/GR-FIN-021.md) · Evaluate an investment · Évaluer un investissement

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
