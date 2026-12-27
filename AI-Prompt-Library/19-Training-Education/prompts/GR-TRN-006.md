# GR-TRN-006 · Adapt training to a mixed group

### Adapter une formation à un groupe hétérogène

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-006)

| Field | Value |
|---|---|
| **ID** | GR-TRN-006 |
| **CATEGORY** | Training & Education · Design training |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Help beginners and advanced learners progress in the same room.

**FR.** Faire progresser débutants et avancés dans la même salle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LEARNING_OBJECTIVES}}` | Learning objectives | Objectifs pédagogiques | Build a pivot table in 10 minutes · Construire un tableau croisé en 10 minutes |
| `{{LEARNER_PROFILE}}` | Learner profile | Profil des participants | 12 accountants, intermediate Excel · 12 comptables, niveau Excel moyen |
| `{{TRAINING_DURATION}}` | Training duration | Durée de la formation | 1 day, 7 hours · 1 jour, 7 heures |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Help beginners and advanced learners progress in the same room.

# Data supplied
- Learning objectives: {{LEARNING_OBJECTIVES}}
- Learner profile: {{LEARNER_PROFILE}}
- Training duration: {{TRAINING_DURATION}}

# Method
1. Write the core everyone must reach.
2. Create three versions of the same exercise on the same data.
3. Organise peer help without exhausting advanced learners.
4. Plan a checkpoint every 30 minutes.

# Rules
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Core, three-level exercise, organisation, checkpoints.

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
Faire progresser débutants et avancés dans la même salle.

# Données fournies
- Objectifs pédagogiques : {{LEARNING_OBJECTIVES}}
- Profil des participants : {{LEARNER_PROFILE}}
- Durée de la formation : {{TRAINING_DURATION}}

# Méthode
1. Écris le socle que tous doivent atteindre.
2. Crée trois versions du même exercice sur les mêmes données.
3. Organise l'entraide sans épuiser les avancés.
4. Prévois un repère toutes les 30 minutes.

# Règles
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Socle, exercice à trois niveaux, organisation, repères.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Core, three-level exercise, organisation, checkpoints.

**FR.** Socle, exercice à trois niveaux, organisation, repères.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Same file: the beginner adds, the intermediate filters, the advanced explains a gap.

**FR.** Même fichier : le débutant additionne, l'intermédiaire filtre, l'avancé explique un écart.

## VALIDATION · VALIDATION

**EN.** Everyone can join the shared correction.

**FR.** Tous peuvent participer à la correction commune.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Following the fastest pace.
- Giving advanced learners "more of the same".

**FR**

- Suivre le rythme du plus rapide.
- Donner aux avancés « plus de la même chose ».

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A short test before the session tells you a lot. Five questions are enough.
>
> **FR.** Un court test avant la session vous dit tout. Cinq questions suffisent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-003](GR-TRN-003.md) · Create an exercise with data and answers · Créer un exercice avec données et corrigé
- [GR-ENG-009](../../02-Prompt-Engineering/prompts/GR-ENG-009.md) · Adapt a prompt to different AI tools · Adapter un prompt à différents outils d'IA
- [GR-HRM-008](../../11-Human-Resources/prompts/GR-HRM-008.md) · Prepare a structured hiring interview · Préparer un entretien de recrutement structuré

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
