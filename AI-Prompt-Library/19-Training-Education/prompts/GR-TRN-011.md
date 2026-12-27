# GR-TRN-011 · Mark work with useful feedback

### Corriger un travail avec un retour utile

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-011)

| Field | Value |
|---|---|
| **ID** | GR-TRN-011 |
| **CATEGORY** | Training & Education · Run, assess, support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Give precise, fair feedback that helps progress.

**FR.** Donner un retour précis, juste et qui aide à progresser.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LEARNER_WORK}}` | Learner's work | Travail de l'apprenant | Paste the answer without the name · Coller la réponse sans le nom |
| `{{EVALUATION_CRITERIA}}` | Evaluation criteria | Critères d'évaluation | Accuracy, clarity, sources · Exactitude, clarté, sources |
| `{{LEARNING_OBJECTIVES}}` | Learning objectives | Objectifs pédagogiques | Build a pivot table in 10 minutes · Construire un tableau croisé en 10 minutes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Give precise, fair feedback that helps progress.

# Data supplied
- Learner's work: {{LEARNER_WORK}}
- Evaluation criteria: {{EVALUATION_CRITERIA}}
- Learning objectives: {{LEARNING_OBJECTIVES}}

# Method
1. Assess each criterion with evidence from the work.
2. Tell misunderstanding from slip.
3. Write one success, one fix, one next step.
4. Suggest a short targeted exercise.

# Rules
- The final mark belongs to the trainer: you suggest, you do not decide.
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of criterion, evidence, opinion; 100-word feedback; exercise.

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
Donner un retour précis, juste et qui aide à progresser.

# Données fournies
- Travail de l'apprenant : {{LEARNER_WORK}}
- Critères d'évaluation : {{EVALUATION_CRITERIA}}
- Objectifs pédagogiques : {{LEARNING_OBJECTIVES}}

# Méthode
1. Évalue chaque critère avec une preuve tirée du travail.
2. Distingue erreur de compréhension et étourderie.
3. Écris un point réussi, un point à corriger, un prochain pas.
4. Propose un exercice court ciblé.

# Règles
- La note finale appartient au formateur : tu proposes, tu ne décides pas.
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau critère, preuve, avis ; retour de 100 mots ; exercice.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of criterion, evidence, opinion; 100-word feedback; exercise.

**FR.** Tableau critère, preuve, avis ; retour de 100 mots ; exercice.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Your filter is right. The total ignores it because the measure uses ALL. Try ALLSELECTED."

**FR.** « Votre filtre est juste. Le total l'ignore, car la mesure utilise ALL. Essayez ALLSELECTED. »

## VALIDATION · VALIDATION

**EN.** The participant knows what to do in the next ten minutes.

**FR.** Le participant sait quoi faire dans les dix minutes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "good work, keep going".
- Pasting the learner's name into the tool.

**FR**

- Écrire « bon travail, continuez ».
- Coller le nom de l'apprenant dans l'outil.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One thing to fix at a time. The rest can wait for the next version.
>
> **FR.** Un seul point à corriger à la fois. Le reste attendra la prochaine version.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-007](GR-TRN-007.md) · Simulate an interview or difficult situation · Simuler un entretien ou une situation difficile
- [GR-HRM-008](../../11-Human-Resources/prompts/GR-HRM-008.md) · Prepare a structured hiring interview · Préparer un entretien de recrutement structuré
- [GR-CTL-005](../../10-Management-Control/prompts/GR-CTL-005.md) · Write a useful management comment · Écrire un commentaire de gestion utile

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
