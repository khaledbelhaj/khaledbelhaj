# GR-ENG-008 · Build an evaluation grid for answers

### Construire une grille d'évaluation de réponses

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-008)

| Field | Value |
|---|---|
| **ID** | GR-ENG-008 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Have observable criteria to judge an AI answer.

**FR.** Disposer de critères observables pour juger une réponse d'IA.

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
Have observable criteria to judge an AI answer.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Situation of use: {{USAGE_SITUATION}}

# Method
1. Separate knock-out and scored criteria.
2. Describe each level with an observable example.
3. Weight by the severity of an error in {{USAGE_SITUATION}}.
4. Provide a scored sample answer.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Grid, weighting, scored example.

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
Disposer de critères observables pour juger une réponse d'IA.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Situation d'usage : {{USAGE_SITUATION}}

# Méthode
1. Distingue critères éliminatoires et critères notés.
2. Décris chaque niveau par un exemple observable.
3. Pondère selon la gravité d'une erreur dans {{USAGE_SITUATION}}.
4. Fournis une réponse notée en exemple.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Grille, pondération, exemple noté.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Grid, weighting, scored example.

**FR.** Grille, pondération, exemple noté.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Knock-out: a figure absent from the data. Scored: clarity, 0 to 3, with description.

**FR.** Éliminatoire : un chiffre absent des données. Noté : clarté, 0 à 3, avec description.

## VALIDATION · VALIDATION

**EN.** Two people score the same answer within one point.

**FR.** Deux personnes notent la même réponse à un point près.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using "overall quality" as a criterion.
- Scoring out of 100 without anchors.

**FR**

- Mettre « qualité globale » comme critère.
- Noter sur 100 sans repères.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Four applied criteria beat twelve forgotten ones.
>
> **FR.** Quatre critères appliqués valent mieux que douze critères oubliés.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-007](GR-ENG-007.md) · Compare several AI answers to the same prompt · Comparer plusieurs réponses d'IA au même prompt
- [GR-GOV-003](../../21-AI-Governance/prompts/GR-GOV-003.md) · Write an AI usage policy · Rédiger une charte d'usage de l'IA
- [GR-TRN-001](../../19-Training-Education/prompts/GR-TRN-001.md) · Write measurable learning objectives · Écrire des objectifs pédagogiques mesurables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
