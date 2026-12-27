# GR-GOV-008 · React to a data leak to an AI tool

### Réagir à une fuite de données vers une IA

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-008)

| Field | Value |
|---|---|
| **ID** | GR-GOV-008 |
| **CATEGORY** | AI Governance · Control and steering |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Organise the first hours after accidental sharing.

**FR.** Organiser les premières heures après un partage accidentel.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INCIDENT_DESCRIPTION}}` | Incident description | Description de l'incident | Customer file pasted at 10 am into a public tool · Fichier client collé à 10 h dans un outil public |
| `{{SHARING_RULES}}` | Sharing rules | Règles de partage | Customer data forbidden outside approved tools · Données clients interdites hors outils approuvés |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Organise the first hours after accidental sharing.

# Data supplied
- Incident description: {{INCIDENT_DESCRIPTION}}
- Sharing rules: {{SHARING_RULES}}

# Method
1. Establish facts: what, when, which tool, which account.
2. List immediate actions in order.
3. Prepare the message to managers without repeating the data.
4. Suggest two prevention measures.

# Rules
- Notification duties depend on the country: the data protection officer decides.
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Timeline, actions, message, prevention.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable de la gouvernance de l'IA, pragmatique et prudent.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Organiser les premières heures après un partage accidentel.

# Données fournies
- Description de l'incident : {{INCIDENT_DESCRIPTION}}
- Règles de partage : {{SHARING_RULES}}

# Méthode
1. Établis les faits : quoi, quand, quel outil, quel compte.
2. Liste les actions immédiates dans l'ordre.
3. Prépare le message aux responsables, sans recopier la donnée.
4. Propose deux mesures de prévention.

# Règles
- Les obligations de notification dépendent du pays : le responsable des données décide.
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Chronologie, actions, message, prévention.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Timeline, actions, message, prevention.

**FR.** Chronologie, actions, message, prévention.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Delete the conversation, change the pasted password, inform the officer within the hour.

**FR.** Supprimer la conversation, changer le mot de passe collé, prévenir le responsable dans l'heure.

## VALIDATION · VALIDATION

**EN.** The exposed password no longer works.

**FR.** Le mot de passe exposé ne fonctionne plus.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Waiting to be sure before informing.
- Looking for a culprit on day one.

**FR**

- Attendre d'être sûr avant de prévenir.
- Chercher un coupable le premier jour.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Thank the person who reports. That is how the next one will speak up.
>
> **FR.** Remerciez la personne qui signale. C'est ainsi que la suivante parlera aussi.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-041](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-041.md) · Prepare a migration with AI without sharing your data · Faire préparer une migration par une IA sans lui donner vos données
- [GR-ENG-009](../../02-Prompt-Engineering/prompts/GR-ENG-009.md) · Adapt a prompt to different AI tools · Adapter un prompt à différents outils d'IA
- [GR-PBI-020](../../03-Power-BI/prompts/GR-PBI-020.md) · Diagnose a refresh failure · Diagnostiquer un échec d'actualisation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
