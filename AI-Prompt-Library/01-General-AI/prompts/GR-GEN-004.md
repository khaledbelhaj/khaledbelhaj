# GR-GEN-004 · Write minutes from rough notes

### Rédiger un compte rendu à partir de notes

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-004)

| Field | Value |
|---|---|
| **ID** | GR-GEN-004 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Produce faithful, short, action-oriented minutes.

**FR.** Produire un compte rendu fidèle, court et orienté vers les actions.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEETING_NOTES}}` | Meeting notes | Notes de réunion | Paste the rough notes · Coller les notes brutes |
| `{{PARTICIPANTS}}` | Participants (roles) | Participants (rôles) | Buyer, logistics manager · Acheteur, responsable logistique |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce faithful, short, action-oriented minutes.

# Data supplied
- Meeting notes: {{MEETING_NOTES}}
- Participants (roles): {{PARTICIPANTS}}

# Method
1. Separate decisions, actions, information and disagreements.
2. Assign each action to a person and date found in the notes.
3. Mark "to be specified" if one is missing.
4. Write the cover message.

# Rules
- Do not attribute any words or commitment missing from the notes.
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Decisions, action table, open points, message.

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
Produire un compte rendu fidèle, court et orienté vers les actions.

# Données fournies
- Notes de réunion : {{MEETING_NOTES}}
- Participants (rôles) : {{PARTICIPANTS}}

# Méthode
1. Sépare décisions, actions, informations et désaccords.
2. Attribue chaque action à une personne et une date présentes dans les notes.
3. Marque « à préciser » si l'une manque.
4. Écris le message d'envoi.

# Règles
- N'attribue aucune parole ou engagement absent des notes.
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Décisions, tableau des actions, points ouverts, message.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Decisions, action table, open points, message.

**FR.** Décisions, tableau des actions, points ouverts, message.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Action: send the revised budget. Owner: Amina. Date: to be specified.

**FR.** Action : envoyer le budget révisé. Responsable : Amina. Date : à préciser.

## VALIDATION · VALIDATION

**EN.** A participant confirms the decisions before sending.

**FR.** Un participant confirme les décisions avant l'envoi.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Telling the meeting in order.
- Filling a gap with a guess.

**FR**

- Raconter la réunion dans l'ordre.
- Combler un trou par une supposition.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Minutes sent within the hour are read. Next week's are filed.
>
> **FR.** Le compte rendu envoyé dans l'heure est lu. Celui de la semaine suivante est classé.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-019](../../09-Finance-Accounting/prompts/GR-FIN-019.md) · Produce a monthly financial report · Produire un rapport financier mensuel
- [GR-COP-002](../../15-Microsoft-Copilot/prompts/GR-COP-002.md) · Turn a document into a PowerPoint deck · Transformer un document en présentation PowerPoint
- [GR-XLS-067](../../04-Excel/prompts/GR-XLS-067.md) · Create a refreshable Excel dashboard · Créer un tableau de bord Excel actualisable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
