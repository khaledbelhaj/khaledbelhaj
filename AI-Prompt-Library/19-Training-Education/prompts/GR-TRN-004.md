# GR-TRN-004 · Create a quiz that measures understanding

### Créer un quiz qui mesure la compréhension

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-004)

| Field | Value |
|---|---|
| **ID** | GR-TRN-004 |
| **CATEGORY** | Training & Education · Design training |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Write questions that tell understanding from recognition.

**FR.** Écrire des questions qui distinguent comprendre et reconnaître.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRAINING_TOPIC}}` | Training topic | Sujet de la formation | Pivot tables · Tableaux croisés dynamiques |
| `{{LEARNING_OBJECTIVES}}` | Learning objectives | Objectifs pédagogiques | Build a pivot table in 10 minutes · Construire un tableau croisé en 10 minutes |
| `{{LEARNER_PROFILE}}` | Learner profile | Profil des participants | 12 accountants, intermediate Excel · 12 comptables, niveau Excel moyen |
| `{{QUESTION_COUNT}}` | Number of questions | Nombre de questions | 10 · 10 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write questions that tell understanding from recognition.

# Data supplied
- Training topic: {{TRAINING_TOPIC}}
- Learning objectives: {{LEARNING_OBJECTIVES}}
- Learner profile: {{LEARNER_PROFILE}}
- Number of questions: {{QUESTION_COUNT}}

# Method
1. Link each question to an objective.
2. Write a situation, not a definition.
3. Make each wrong answer a real mistake.
4. Explain why each choice is right or wrong.

# Rules
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Questions, choices, correct answer, explanation, objective.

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
Écrire des questions qui distinguent comprendre et reconnaître.

# Données fournies
- Sujet de la formation : {{TRAINING_TOPIC}}
- Objectifs pédagogiques : {{LEARNING_OBJECTIVES}}
- Profil des participants : {{LEARNER_PROFILE}}
- Nombre de questions : {{QUESTION_COUNT}}

# Méthode
1. Relie chaque question à un objectif.
2. Écris une situation, pas une définition.
3. Fais de chaque mauvaise réponse une erreur réelle.
4. Explique pourquoi chaque choix est juste ou faux.

# Règles
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Questions, choix, bonne réponse, explication, objectif.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Questions, choices, correct answer, explanation, objective.

**FR.** Questions, choix, bonne réponse, explication, objectif.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "The table total does not match the sum of rows. What do you check first?"

**FR.** « Le total du tableau ne correspond pas à la somme des lignes. Que vérifiez-vous d'abord ? »

## VALIDATION · VALIDATION

**EN.** An expert answers all, a beginner fewer than half.

**FR.** Un expert répond à toutes, un débutant à moins de la moitié.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using "all of the above".
- Making the right answer longer.

**FR**

- Mettre « toutes les réponses ».
- Rendre la bonne réponse plus longue.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Collect wrong answers during classes: those are the real ones.
>
> **FR.** Récoltez vos mauvaises réponses pendant les cours : ce sont les vraies.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-007](../../15-Microsoft-Copilot/prompts/GR-COP-007.md) · Measure how reliable Copilot is on a Power BI report · Mesurer la fiabilité de Copilot sur un rapport Power BI
- [GR-DAX-021](../../06-DAX/prompts/GR-DAX-021.md) · Fix a matrix total that looks wrong · Corriger un total de matrice qui paraît faux
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
