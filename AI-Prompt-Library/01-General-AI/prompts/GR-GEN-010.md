# GR-GEN-010 · Answer a delicate e-mail

### Répondre à un e-mail délicat

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-010)

| Field | Value |
|---|---|
| **ID** | GR-GEN-010 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Write a firm, courteous reply that moves the situation forward.

**FR.** Écrire une réponse ferme et courtoise qui fait avancer la situation.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{RECEIVED_MESSAGE}}` | Message received | Message reçu | Paste the message without personal data · Coller le message sans données personnelles |
| `{{RESPONSE_GOAL}}` | Reply goal | But de la réponse | Keep the customer and confirm the date · Garder le client et confirmer la date |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write a firm, courteous reply that moves the situation forward.

# Data supplied
- Message received: {{RECEIVED_MESSAGE}}
- Reply goal: {{RESPONSE_GOAL}}

# Method
1. Summarise what the person asks and what worries them.
2. Separate established facts from interpretations.
3. Write two versions: short and detailed.
4. Flag any sentence that commits the organisation.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Message reading, two replies, sentences to approve.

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
Écrire une réponse ferme et courtoise qui fait avancer la situation.

# Données fournies
- Message reçu : {{RECEIVED_MESSAGE}}
- But de la réponse : {{RESPONSE_GOAL}}

# Méthode
1. Résume ce que l'interlocuteur demande et ce qui l'inquiète.
2. Sépare faits établis et interprétations.
3. Rédige deux versions : courte et détaillée.
4. Signale toute phrase qui engage l'organisation.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Lecture du message, deux réponses, phrases à valider.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Message reading, two replies, sentences to approve.

**FR.** Lecture du message, deux réponses, phrases à valider.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "You are right about the delay. The delivery leaves on Tuesday. I will confirm the tracking number that evening."

**FR.** « Vous avez raison sur le délai. La livraison partira mardi. Je vous confirme le numéro de suivi mardi soir. »

## VALIDATION · VALIDATION

**EN.** Reread the next day or have it read if the topic is sensitive.

**FR.** Relisez le lendemain ou faites relire si le sujet est sensible.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Pasting a message containing personal data.
- Promising an unconfirmed date.

**FR**

- Coller un message contenant des données personnelles.
- Promettre une date non confirmée.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the point where the other person is right. There almost always is one.
>
> **FR.** Commencez par le point où l'autre a raison. Il y en a presque toujours un.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PUB-002](../../24-Public-Sector/prompts/GR-PUB-002.md) · Prepare a reply to a citizen · Préparer une réponse à un usager
- [GR-COP-004](../../15-Microsoft-Copilot/prompts/GR-COP-004.md) · Review an e-mail before sending with Copilot · Relire un e-mail avant envoi avec Copilot
- [GR-COP-010](../../15-Microsoft-Copilot/prompts/GR-COP-010.md) · Prepare your day with Copilot · Préparer sa journée avec Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
