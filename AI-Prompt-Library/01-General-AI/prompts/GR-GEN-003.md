# GR-GEN-003 · Prepare a useful meeting

### Préparer une réunion utile

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-003)

| Field | Value |
|---|---|
| **ID** | GR-GEN-003 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Turn a vague topic into a short meeting with an expected decision.

**FR.** Transformer un sujet vague en réunion courte avec une décision attendue.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEETING_DESCRIPTION}}` | Meeting description | Description de la réunion | Supplier review, Tuesday 2 pm, 30 minutes · Revue fournisseur, mardi 14 h, 30 minutes |
| `{{PARTICIPANTS}}` | Participants (roles) | Participants (rôles) | Buyer, logistics manager · Acheteur, responsable logistique |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn a vague topic into a short meeting with an expected decision.

# Data supplied
- Meeting description: {{MEETING_DESCRIPTION}}
- Participants (roles): {{PARTICIPANTS}}
- Decision needed: {{DECISION_NEEDED}}

# Method
1. Check that a meeting is needed and offer the written alternative.
2. Word the expected decision.
3. Build a timed agenda with an owner per item.
4. Write the invitation and pre-reading.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Opinion, agenda, invitation, questions to prepare.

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
Transformer un sujet vague en réunion courte avec une décision attendue.

# Données fournies
- Description de la réunion : {{MEETING_DESCRIPTION}}
- Participants (rôles) : {{PARTICIPANTS}}
- Décision attendue : {{DECISION_NEEDED}}

# Méthode
1. Vérifie qu'une réunion est nécessaire et propose l'alternative écrite.
2. Formule la décision attendue.
3. Construis l'ordre du jour minuté avec un responsable par point.
4. Écris le message d'invitation et ce qu'il faut lire avant.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Avis, ordre du jour, invitation, questions à préparer.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Opinion, agenda, invitation, questions to prepare.

**FR.** Avis, ordre du jour, invitation, questions à préparer.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 30 minutes: 5 facts, 10 options, 10 debate, 5 decision. Three people instead of eleven.

**FR.** 30 minutes : 5 faits, 10 options, 10 débat, 5 décision. Trois personnes au lieu de onze.

## VALIDATION · VALIDATION

**EN.** Every participant knows why they are there.

**FR.** Chaque participant sait pourquoi il vient.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- An agenda made of topic names.
- Inviting people just to inform them.

**FR**

- Un ordre du jour fait de noms de sujets.
- Inviter pour informer.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write the decision at the top of the invitation. If you cannot, postpone.
>
> **FR.** Écrivez la décision en haut de l'invitation. Si vous n'y arrivez pas, reportez.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-014](../../16-AI-Agents/prompts/GR-AGT-014.md) · Meeting preparation agent · Agent de préparation de réunion
- [GR-EXE-003](../../25-Executive-Management/prompts/GR-EXE-003.md) · Prepare a board meeting · Préparer un conseil d'administration
- [GR-CTL-006](../../10-Management-Control/prompts/GR-CTL-006.md) · Prepare a budget discussion · Préparer un dialogue budgétaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
