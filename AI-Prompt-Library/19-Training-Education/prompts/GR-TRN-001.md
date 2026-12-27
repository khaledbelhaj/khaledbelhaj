# GR-TRN-001 · Write measurable learning objectives

### Écrire des objectifs pédagogiques mesurables

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-001)

| Field | Value |
|---|---|
| **ID** | GR-TRN-001 |
| **CATEGORY** | Training & Education · Design training |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Turn a training theme into observable skills.

**FR.** Transformer un thème de formation en compétences observables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRAINING_TOPIC}}` | Training topic | Sujet de la formation | Pivot tables · Tableaux croisés dynamiques |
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
Turn a training theme into observable skills.

# Data supplied
- Training topic: {{TRAINING_TOPIC}}
- Learner profile: {{LEARNER_PROFILE}}
- Training duration: {{TRAINING_DURATION}}

# Method
1. Ask what participants must do at work.
2. Write four objectives with an observable verb.
3. State conditions and expected level.
4. Attach the evidence of success.

# Rules
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of objective, condition, level, evidence.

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
Transformer un thème de formation en compétences observables.

# Données fournies
- Sujet de la formation : {{TRAINING_TOPIC}}
- Profil des participants : {{LEARNER_PROFILE}}
- Durée de la formation : {{TRAINING_DURATION}}

# Méthode
1. Demande ce que les participants devront faire au travail.
2. Écris quatre objectifs avec un verbe observable.
3. Précise conditions et niveau attendu.
4. Associe la preuve de réussite.

# Règles
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau objectif, condition, niveau, preuve.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of objective, condition, level, evidence.

**FR.** Tableau objectif, condition, niveau, preuve.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Build a pivot table of sales by month in ten minutes from an unknown file."

**FR.** « Construire un tableau croisé des ventes par mois en dix minutes, à partir d'un fichier inconnu. »

## VALIDATION · VALIDATION

**EN.** You can answer yes or no to each objective after observation.

**FR.** On peut dire oui ou non à chaque objectif après observation.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "know" or "be aware of".
- Setting ten objectives for one day.

**FR**

- Écrire « connaître » ou « être sensibilisé ».
- Fixer dix objectifs pour une journée.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Imagine filming the participant. What is on the screen?
>
> **FR.** Imaginez que vous filmez le participant. Que voit-on à l'écran ?

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-003](../../11-Human-Resources/prompts/GR-HRM-003.md) · Build a skills map · Établir une cartographie des compétences
- [GR-TRN-012](GR-TRN-012.md) · Measure the real effect of training · Mesurer l'effet réel d'une formation
- [GR-HRM-010](../../11-Human-Resources/prompts/GR-HRM-010.md) · Prepare an annual review · Préparer un entretien annuel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
