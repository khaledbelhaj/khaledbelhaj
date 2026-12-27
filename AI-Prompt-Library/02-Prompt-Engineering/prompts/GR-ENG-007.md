# GR-ENG-007 · Compare several AI answers to the same prompt

### Comparer plusieurs réponses d'IA au même prompt

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-007)

| Field | Value |
|---|---|
| **ID** | GR-ENG-007 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Choose or combine answers with explicit criteria.

**FR.** Choisir ou combiner des réponses avec des critères explicites.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{ANSWER_LIST}}` | Answers to compare | Réponses à comparer | Answer A, answer B, answer C · Réponse A, réponse B, réponse C |
| `{{EVALUATION_CRITERIA}}` | Evaluation criteria | Critères d'évaluation | Accuracy, clarity, sources · Exactitude, clarté, sources |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose or combine answers with explicit criteria.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Answers to compare: {{ANSWER_LIST}}
- Evaluation criteria: {{EVALUATION_CRITERIA}}

# Method
1. Anonymise answers: A, B, C.
2. Score each by {{EVALUATION_CRITERIA}} with evidence from the text.
3. List factual disagreements and how to settle them.
4. Suggest the best one or a combination.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Score table with evidence, disagreements, recommendation.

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
Choisir ou combiner des réponses avec des critères explicites.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Réponses à comparer : {{ANSWER_LIST}}
- Critères d'évaluation : {{EVALUATION_CRITERIA}}

# Méthode
1. Anonymise les réponses : A, B, C.
2. Note chacune selon {{EVALUATION_CRITERIA}} avec une preuve tirée du texte.
3. Relève les désaccords de fait et dis comment les trancher.
4. Propose la meilleure ou une combinaison.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de notes avec preuves, désaccords, recommandation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Score table with evidence, disagreements, recommendation.

**FR.** Tableau de notes avec preuves, désaccords, recommandation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A and B give the same sum, C another: recompute before scoring style.

**FR.** A et B donnent la même somme, C une autre : recalcul nécessaire avant toute note de style.

## VALIDATION · VALIDATION

**EN.** Change the order of answers: does the ranking hold?

**FR.** Changez l'ordre des réponses : le classement tient-il ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Preferring the longest one.
- Having AIs vote on a fact.

**FR**

- Préférer la plus longue.
- Faire voter les IA sur un fait.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A disagreement between two models is valuable information. Look there.
>
> **FR.** Un désaccord entre deux modèles est une information précieuse. Allez voir là.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-008](GR-ENG-008.md) · Build an evaluation grid for answers · Construire une grille d'évaluation de réponses
- [GR-VIZ-021](../../20-Data-Visualization/prompts/GR-VIZ-021.md) · Compare two mock-ups with a scorecard · Comparer deux maquettes avec une grille
- [GR-GEN-015](../../01-General-AI/prompts/GR-GEN-015.md) · Compare options before a decision · Comparer des options avant une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
