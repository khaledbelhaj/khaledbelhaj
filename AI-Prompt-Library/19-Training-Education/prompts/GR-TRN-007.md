# GR-TRN-007 · Simulate an interview or difficult situation

### Simuler un entretien ou une situation difficile

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-007)

| Field | Value |
|---|---|
| **ID** | GR-TRN-007 |
| **CATEGORY** | Training & Education · Run, assess, support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Practise with AI playing a role, then receive feedback.

**FR.** S'entraîner avec une IA qui joue un rôle, puis recevoir un retour.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SIMULATION_ROLE}}` | Role to play | Rôle à jouer | Customer disputing an invoice · Client qui conteste une facture |
| `{{SIMULATION_GOAL}}` | Simulation goal | But de la simulation | Answer a disagreement calmly · Répondre calmement à un désaccord |
| `{{LEARNER_PROFILE}}` | Learner profile | Profil des participants | 12 accountants, intermediate Excel · 12 comptables, niveau Excel moyen |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Practise with AI playing a role, then receive feedback.

# Data supplied
- Role to play: {{SIMULATION_ROLE}}
- Simulation goal: {{SIMULATION_GOAL}}
- Learner profile: {{LEARNER_PROFILE}}

# Method
1. Play {{SIMULATION_ROLE}} realistically, one line at a time.
2. Wait for my answer before continuing.
3. Raise the difficulty gradually.
4. At the word STOP, leave the role and give three precise comments.

# Rules
- Stay respectful and stop the simulation at the word STOP.
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Turn-by-turn dialogue, then feedback: worked, improve, sentence to retry.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es formateur certifié qui fait pratiquer avant d'expliquer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
S'entraîner avec une IA qui joue un rôle, puis recevoir un retour.

# Données fournies
- Rôle à jouer : {{SIMULATION_ROLE}}
- But de la simulation : {{SIMULATION_GOAL}}
- Profil des participants : {{LEARNER_PROFILE}}

# Méthode
1. Joue {{SIMULATION_ROLE}} de façon réaliste, une réplique à la fois.
2. Attends ma réponse avant de continuer.
3. Augmente la difficulté progressivement.
4. Au mot STOP, sors du rôle et donne trois retours précis.

# Règles
- Reste respectueux et arrête la simulation dès le mot STOP.
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Dialogue tour par tour, puis retour : réussi, à améliorer, phrase à réessayer.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Turn-by-turn dialogue, then feedback: worked, improve, sentence to retry.

**FR.** Dialogue tour par tour, puis retour : réussi, à améliorer, phrase à réessayer.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Role: customer disputing an invoice. "I will not pay, your colleague promised me something else."

**FR.** Rôle : client qui conteste une facture. « Je ne paierai pas, votre collègue m'avait promis autre chose. »

## VALIDATION · VALIDATION

**EN.** Replay the same scene: the second is better.

**FR.** Rejouez la même scène : la deuxième est meilleure.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for the whole script at once.
- Taking AI feedback as a judgement of your worth.

**FR**

- Demander le scénario complet d'un coup.
- Prendre le retour de l'IA pour un jugement de votre valeur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Say your answers aloud before typing them. Speaking is the real exercise.
>
> **FR.** Dites vos réponses à voix haute avant de les taper. L'oral est le vrai exercice.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-011](GR-TRN-011.md) · Mark work with useful feedback · Corriger un travail avec un retour utile
- [GR-TRN-009](GR-TRN-009.md) · Prepare for a job interview · Préparer un entretien d'embauche
- [GR-AGT-026](../../16-AI-Agents/prompts/GR-AGT-026.md) · Simulate attacks on an agent · Simuler des attaques contre un agent

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
