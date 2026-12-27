# GR-TRN-002 · Build a one-day training programme

### Construire le programme d'une journée de formation

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-002)

| Field | Value |
|---|---|
| **ID** | GR-TRN-002 |
| **CATEGORY** | Training & Education · Design training |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Balance input, practice and checks over a realistic day.

**FR.** Équilibrer apports, pratique et contrôle sur une journée réaliste.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRAINING_TOPIC}}` | Training topic | Sujet de la formation | Pivot tables · Tableaux croisés dynamiques |
| `{{LEARNER_PROFILE}}` | Learner profile | Profil des participants | 12 accountants, intermediate Excel · 12 comptables, niveau Excel moyen |
| `{{LEARNING_OBJECTIVES}}` | Learning objectives | Objectifs pédagogiques | Build a pivot table in 10 minutes · Construire un tableau croisé en 10 minutes |
| `{{TRAINING_DURATION}}` | Training duration | Durée de la formation | 1 day, 7 hours · 1 jour, 7 heures |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Balance input, practice and checks over a realistic day.

# Data supplied
- Training topic: {{TRAINING_TOPIC}}
- Learner profile: {{LEARNER_PROFILE}}
- Learning objectives: {{LEARNING_OBJECTIVES}}
- Training duration: {{TRAINING_DURATION}}

# Method
1. Order concepts by dependency.
2. Alternate short input and practice on data.
3. Plan slack and a backup activity.
4. State what is cut if you run late.

# Rules
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Timetable, activity, material, check, fallback plan.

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
Équilibrer apports, pratique et contrôle sur une journée réaliste.

# Données fournies
- Sujet de la formation : {{TRAINING_TOPIC}}
- Profil des participants : {{LEARNER_PROFILE}}
- Objectifs pédagogiques : {{LEARNING_OBJECTIVES}}
- Durée de la formation : {{TRAINING_DURATION}}

# Méthode
1. Classe les notions selon leur dépendance.
2. Alterne apport court et pratique sur données.
3. Prévois une marge et une activité de secours.
4. Indique ce qui sera coupé en cas de retard.

# Règles
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau horaire, activité, support, contrôle, plan de repli.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Timetable, activity, material, check, fallback plan.

**FR.** Tableau horaire, activité, support, contrôle, plan de repli.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 9:45, 35 minutes: each person cleans 12 wrong rows, then compares with a neighbour.

**FR.** 9 h 45, 35 minutes : chacun nettoie 12 lignes fausses, puis compare avec un voisin.

## VALIDATION · VALIDATION

**EN.** Practice takes at least half the time.

**FR.** La pratique occupe au moins la moitié du temps.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Filling every minute.
- Leaving practice to the end.

**FR**

- Remplir chaque minute.
- Garder la pratique pour la fin.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Decide the day before what you will sacrifice. On the day it is too late.
>
> **FR.** Décidez la veille de ce que vous sacrifierez. Le jour même, il est trop tard.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-018](../../01-General-AI/prompts/GR-GEN-018.md) · Plan a realistic working week · Planifier une semaine de travail réaliste
- [GR-HRM-009](../../11-Human-Resources/prompts/GR-HRM-009.md) · Build an annual training plan · Construire un plan de formation annuel
- [GR-XLS-088](../../04-Excel/prompts/GR-XLS-088.md) · Build an Excel upskilling plan · Construire un plan de montée en compétence Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
