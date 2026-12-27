# GR-GEN-020 · Prepare questions for an expert interview

### Préparer des questions pour un entretien d'expert

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-020)

| Field | Value |
|---|---|
| **ID** | GR-GEN-020 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Get the most out of thirty minutes with someone who knows.

**FR.** Tirer le maximum de trente minutes avec quelqu'un qui sait.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{RESEARCH_QUESTION}}` | Research question | Question de recherche | Which notice period applies? · Quel délai de préavis s'applique ? |
| `{{EXPERT_PROFILE}}` | Expert profile | Profil de l'expert | Head of consolidation, 15 years' experience · Responsable de la consolidation, 15 ans de métier |
| `{{KNOWN_FACTS}}` | Established facts | Faits établis | 27 orders, one delivered on time · 27 commandes, une livrée à l'heure |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get the most out of thirty minutes with someone who knows.

# Data supplied
- Research question: {{RESEARCH_QUESTION}}
- Expert profile: {{EXPERT_PROFILE}}
- Established facts: {{KNOWN_FACTS}}

# Method
1. Drop questions already answered in {{KNOWN_FACTS}}.
2. Write eight open questions, from simplest to most sensitive.
3. Prepare a concrete follow-up for each.
4. Plan the last question: "what have I not asked?".

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Timed guide, follow-ups, note grid.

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
Tirer le maximum de trente minutes avec quelqu'un qui sait.

# Données fournies
- Question de recherche : {{RESEARCH_QUESTION}}
- Profil de l'expert : {{EXPERT_PROFILE}}
- Faits établis : {{KNOWN_FACTS}}

# Méthode
1. Écarte les questions dont la réponse est dans {{KNOWN_FACTS}}.
2. Écris huit questions ouvertes, de la plus simple à la plus sensible.
3. Prépare une relance concrète pour chacune.
4. Prévois la question finale : « que n'ai-je pas demandé ? ».

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Guide minuté, relances, grille de notes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Timed guide, follow-ups, note grid.

**FR.** Guide minuté, relances, grille de notes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Tell me about the last close that went wrong." rather than "Does the close go well?"

**FR.** « Racontez-moi la dernière clôture qui s'est mal passée. » plutôt que « La clôture se passe-t-elle bien ? »

## VALIDATION · VALIDATION

**EN.** At least one answer contradicts what you thought.

**FR.** Au moins une réponse contredit ce que vous pensiez.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking questions that contain the answer.
- Moving on without leaving silence.

**FR**

- Poser des questions qui contiennent la réponse.
- Enchaîner sans laisser de silence.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask for a story, not an opinion. Stories contain the exceptions.
>
> **FR.** Demandez une histoire, pas une opinion. Les histoires contiennent les exceptions.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-008](../../11-Human-Resources/prompts/GR-HRM-008.md) · Prepare a structured hiring interview · Préparer un entretien de recrutement structuré
- [GR-BIN-001](../../23-Business-Intelligence/prompts/GR-BIN-001.md) · Gather requirements for a BI project · Recueillir le besoin d'un projet décisionnel
- [GR-TRN-009](../../19-Training-Education/prompts/GR-TRN-009.md) · Prepare for a job interview · Préparer un entretien d'embauche

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
