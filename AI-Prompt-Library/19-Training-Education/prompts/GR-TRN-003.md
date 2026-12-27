# GR-TRN-003 · Create an exercise with data and answers

### Créer un exercice avec données et corrigé

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-003)

| Field | Value |
|---|---|
| **ID** | GR-TRN-003 |
| **CATEGORY** | Training & Education · Design training |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Produce a full practical case training a specific skill.

**FR.** Produire un cas pratique complet qui entraîne une compétence précise.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRAINING_TOPIC}}` | Training topic | Sujet de la formation | Pivot tables · Tableaux croisés dynamiques |
| `{{LEARNING_OBJECTIVES}}` | Learning objectives | Objectifs pédagogiques | Build a pivot table in 10 minutes · Construire un tableau croisé en 10 minutes |
| `{{LEARNER_PROFILE}}` | Learner profile | Profil des participants | 12 accountants, intermediate Excel · 12 comptables, niveau Excel moyen |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a full practical case training a specific skill.

# Data supplied
- Training topic: {{TRAINING_TOPIC}}
- Learning objectives: {{LEARNING_OBJECTIVES}}
- Learner profile: {{LEARNER_PROFILE}}
- Data volume: {{DATA_VOLUME}}

# Method
1. Create a plausible work situation.
2. Create fictitious data with two useful traps.
3. Write the brief, gradual hints and computed answers.
4. Plan an extension for fast learners.

# Rules
- Recompute each result in the answer key before giving it.
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Brief, data, three hints, answers, extension.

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
Produire un cas pratique complet qui entraîne une compétence précise.

# Données fournies
- Sujet de la formation : {{TRAINING_TOPIC}}
- Objectifs pédagogiques : {{LEARNING_OBJECTIVES}}
- Profil des participants : {{LEARNER_PROFILE}}
- Volume de données : {{DATA_VOLUME}}

# Méthode
1. Invente une situation de travail plausible.
2. Crée des données fictives avec deux pièges utiles.
3. Rédige énoncé, indices progressifs et corrigé calculé.
4. Prévois une suite pour les plus rapides.

# Règles
- Recalcule chaque résultat du corrigé avant de le donner.
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Énoncé, données, trois indices, corrigé, extension.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Brief, data, three hints, answers, extension.

**FR.** Énoncé, données, trois indices, corrigé, extension.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Trap: two invoices with the same number. The right answer is 7,480, not 8,230.

**FR.** Piège : deux factures avec le même numéro. La réponse juste est 7 480, pas 8 230.

## VALIDATION · VALIDATION

**EN.** Do the exercise yourself without looking at the answers.

**FR.** Faites l'exercice vous-même sans regarder le corrigé.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Providing data that is too clean.
- Releasing unverified answers.

**FR**

- Donner des données trop propres.
- Publier un corrigé jamais vérifié.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A hint should unblock, not answer. Write it as a question.
>
> **FR.** L'indice doit débloquer, pas répondre. Écrivez-le comme une question.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-006](GR-TRN-006.md) · Adapt training to a mixed group · Adapter une formation à un groupe hétérogène
- [GR-EXE-002](../../25-Executive-Management/prompts/GR-EXE-002.md) · Prepare a decision brief · Préparer une note de cadrage pour une décision
- [GR-DAX-029](../../06-DAX/prompts/GR-DAX-029.md) · Generate a DAX answer key for training · Générer un corrigé DAX pour une formation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
