# GR-ENG-003 · Clarify the hidden goal of a request

### Clarifier l'objectif caché d'une demande

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-003)

| Field | Value |
|---|---|
| **ID** | GR-ENG-003 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Move from what is asked to what is truly useful.

**FR.** Passer de ce qui est demandé à ce qui est réellement utile.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{USAGE_SITUATION}}` | Situation of use | Situation d'usage | Every Monday, for the 9 am meeting · Chaque lundi, pour la réunion de 9 h |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move from what is asked to what is truly useful.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Situation of use: {{USAGE_SITUATION}}

# Method
1. Ask "to do what?" three times and note plausible answers.
2. Separate deliverable, use and decision.
3. Word two possible goals.
4. Write a prompt for each.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
"What for" chain, two goals, two prompts.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'ingénierie de prompts qui teste avant de conclure.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Passer de ce qui est demandé à ce qui est réellement utile.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Situation d'usage : {{USAGE_SITUATION}}

# Méthode
1. Pose « pour faire quoi ? » trois fois et note les réponses plausibles.
2. Distingue livrable, usage et décision.
3. Formule deux objectifs possibles.
4. Écris un prompt pour chacun.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Chaîne des « pour quoi », deux objectifs, deux prompts.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** "What for" chain, two goals, two prompts.

**FR.** Chaîne des « pour quoi », deux objectifs, deux prompts.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Asked: "a table of delays". Useful: know which carrier to replace before June.

**FR.** Demandé : « un tableau des retards ». Utile : savoir quel transporteur remplacer avant juin.

## VALIDATION · VALIDATION

**EN.** The requester picks one of the two without hesitation.

**FR.** Le demandeur choisit l'un des deux sans hésiter.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Answering literally.
- Imposing your interpretation.

**FR**

- Répondre à la lettre.
- Imposer son interprétation.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The right question is "what will you do right after reading the answer?".
>
> **FR.** La bonne question est « que ferez-vous juste après avoir lu la réponse ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-012](GR-ENG-012.md) · Split a complex task into a prompt chain · Découper une tâche complexe en chaîne de prompts
- [GR-SAL-009](../../12-Sales-Marketing/prompts/GR-SAL-009.md) · Clarify your professional positioning · Clarifier son positionnement professionnel
- [GR-EXE-011](../../25-Executive-Management/prompts/GR-EXE-011.md) · Link strategic goals and indicators · Relier objectifs stratégiques et indicateurs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
