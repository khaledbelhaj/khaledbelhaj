# GR-TRN-010 · Build a personal learning path

### Construire un parcours d'apprentissage personnel

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-010)

| Field | Value |
|---|---|
| **ID** | GR-TRN-010 |
| **CATEGORY** | Training & Education · Run, assess, support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Plan the acquisition of a skill with evidence of progress.

**FR.** Planifier l'acquisition d'une compétence avec des preuves de progrès.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LEARNING_GOAL}}` | Learning goal | But d'apprentissage | Build a Power BI report alone · Créer un rapport Power BI seul |
| `{{SKILL_LEVEL}}` | Level | Niveau | Beginner · Débutant |
| `{{AVAILABLE_TIME}}` | Available time | Temps disponible | 3 hours a week · 3 heures par semaine |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Plan the acquisition of a skill with evidence of progress.

# Data supplied
- Learning goal: {{LEARNING_GOAL}}
- Level: {{SKILL_LEVEL}}
- Available time: {{AVAILABLE_TIME}}

# Method
1. Assess the starting point with five practical questions.
2. Split into steps ending with something built.
3. Plan spaced reviews and exercises.
4. Set a signal to slow down or speed up.

# Rules
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Starting test, weekly plan, achievements, reviews.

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
Planifier l'acquisition d'une compétence avec des preuves de progrès.

# Données fournies
- But d'apprentissage : {{LEARNING_GOAL}}
- Niveau : {{SKILL_LEVEL}}
- Temps disponible : {{AVAILABLE_TIME}}

# Méthode
1. Évalue le point de départ avec cinq questions pratiques.
2. Découpe en étapes qui finissent par une réalisation.
3. Prévois révisions espacées et exercices.
4. Fixe un signal pour ralentir ou accélérer.

# Règles
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Test de départ, plan par semaine, réalisations, révisions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Starting test, weekly plan, achievements, reviews.

**FR.** Test de départ, plan par semaine, réalisations, révisions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Week 3: rebuild an existing report without looking at the solution.

**FR.** Semaine 3 : reproduire un rapport existant sans regarder la solution.

## VALIDATION · VALIDATION

**EN.** Something showable exists each week.

**FR.** Une réalisation montrable existe chaque semaine.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stacking up videos.
- Planning two hours a day, every day.

**FR**

- Empiler les vidéos.
- Prévoir deux heures par jour, tous les jours.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Build something small and real in the first week.
>
> **FR.** Construisez quelque chose de petit et de vrai dès la première semaine.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-088](../../04-Excel/prompts/GR-XLS-088.md) · Build an Excel upskilling plan · Construire un plan de montée en compétence Excel
- [GR-TRN-001](GR-TRN-001.md) · Write measurable learning objectives · Écrire des objectifs pédagogiques mesurables
- [GR-DAX-029](../../06-DAX/prompts/GR-DAX-029.md) · Generate a DAX answer key for training · Générer un corrigé DAX pour une formation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
