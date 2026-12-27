# GR-PAU-001 · Describe a Power Automate flow before building it

### Décrire un flux Power Automate avant de le créer

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-001)

| Field | Value |
|---|---|
| **ID** | GR-PAU-001 |
| **CATEGORY** | Power Automate · Design flows |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Turn a task into a clear flow: trigger, steps, errors.

**FR.** Transformer une tâche en flux clair : déclencheur, étapes, erreurs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TASK_DESCRIPTION}}` | Task description | Description de la tâche | Sort 300 requests a month · Classer 300 demandes par mois |
| `{{SCHEDULE_RULES}}` | Schedule rules | Règles de calendrier | 3rd of the month at 7 am, except weekends · Le 3 du mois à 7 h, sauf week-end |
| `{{INPUT_FIELDS}}` | Input fields | Champs de saisie | Date, amount, reason · Date, montant, motif |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn a task into a clear flow: trigger, steps, errors.

# Data supplied
- Task description: {{TASK_DESCRIPTION}}
- Schedule rules: {{SCHEDULE_RULES}}
- Input fields: {{INPUT_FIELDS}}

# Method
1. Identify trigger, input and expected result.
2. Write actions in order with conditions.
3. Plan for missing data, duplicates and unavailable service.
4. List connectors, accounts and rights to check.

# Rules
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Text diagram, step table, errors, connectors.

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
Transformer une tâche en flux clair : déclencheur, étapes, erreurs.

# Données fournies
- Description de la tâche : {{TASK_DESCRIPTION}}
- Règles de calendrier : {{SCHEDULE_RULES}}
- Champs de saisie : {{INPUT_FIELDS}}

# Méthode
1. Identifie déclencheur, entrée et résultat attendu.
2. Écris les actions dans l'ordre avec leurs conditions.
3. Prévois donnée absente, doublon et service indisponible.
4. Liste connecteurs, comptes et droits à vérifier.

# Règles
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma en texte, table des étapes, erreurs, connecteurs.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Text diagram, step table, errors, connectors.

**FR.** Schéma en texte, table des étapes, erreurs, connecteurs.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Trigger: file created in a folder. Condition: .xlsx extension. Otherwise: message to the sender.

**FR.** Déclencheur : fichier créé dans un dossier. Condition : extension .xlsx. Sinon : message au déposant.

## VALIDATION · VALIDATION

**EN.** Another person describes the flow in their own words.

**FR.** Une autre personne décrit le flux avec ses mots.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting by dragging actions.
- Using a personal account for a team flow.

**FR**

- Commencer par glisser des actions.
- Utiliser un compte personnel pour un flux d'équipe.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** First write what stops the flow. The rest comes easily.
>
> **FR.** Écrivez d'abord ce qui arrête le flux. Le reste vient facilement.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-006](GR-PAU-006.md) · Handle a flow's errors and retries · Gérer les erreurs et reprises d'un flux
- [GR-AUT-005](../../17-Automation/prompts/GR-AUT-005.md) · Choose between VBA, Power Query, Office Scripts and Power Automate · Choisir entre VBA, Power Query, Office Scripts et Power Automate
- [GR-AUT-004](../../17-Automation/prompts/GR-AUT-004.md) · Write an Office Script for Excel on the web · Écrire un Office Script pour Excel sur le web

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
