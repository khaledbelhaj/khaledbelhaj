# GR-TRN-009 · Prepare for a job interview

### Préparer un entretien d'embauche

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-009)

| Field | Value |
|---|---|
| **ID** | GR-TRN-009 |
| **CATEGORY** | Training & Education · Run, assess, support |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Build answers based on real experiences.

**FR.** Construire des réponses fondées sur des expériences réelles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{JOB_DESCRIPTION}}` | Job description | Description du poste | Data analyst, team of 4 · Analyste de données, équipe de 4 |
| `{{REAL_EXPERIENCE}}` | Real experience | Expérience réelle | Tell the facts in five lines · Raconter les faits en cinq lignes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build answers based on real experiences.

# Data supplied
- Job description: {{JOB_DESCRIPTION}}
- Real experience: {{REAL_EXPERIENCE}}

# Method
1. Infer the five most likely questions.
2. Match each with a real experience: situation, action, result, lesson.
3. Prepare an honest answer about the weak point.
4. Write three questions to ask.

# Rules
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Short answer cards, weak point, questions, practice.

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
Construire des réponses fondées sur des expériences réelles.

# Données fournies
- Description du poste : {{JOB_DESCRIPTION}}
- Expérience réelle : {{REAL_EXPERIENCE}}

# Méthode
1. Déduis les cinq questions les plus probables.
2. Associe à chacune une expérience réelle : situation, action, résultat, leçon.
3. Prépare une réponse honnête sur le point faible.
4. Écris trois questions à poser.

# Règles
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiches de réponse courtes, point faible, questions, entraînement.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Short answer cards, weak point, questions, practice.

**FR.** Fiches de réponse courtes, point faible, questions, entraînement.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "I have not used this tool yet. I learned the previous one in three weeks, here is how."

**FR.** « Je n'ai pas encore utilisé cet outil. J'ai appris le précédent en trois semaines, voici comment. »

## VALIDATION · VALIDATION

**EN.** Each answer fits in 90 spoken seconds.

**FR.** Chaque réponse tient en 90 secondes à l'oral.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Learning by heart.
- Inventing a success.

**FR**

- Apprendre par cœur.
- Inventer une réussite.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Prepare above all the failure you will tell. It is the most revealing question.
>
> **FR.** Préparez surtout l'échec que vous raconterez. C'est la question la plus révélatrice.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-008](../../11-Human-Resources/prompts/GR-HRM-008.md) · Prepare a structured hiring interview · Préparer un entretien de recrutement structuré
- [GR-TRN-008](GR-TRN-008.md) · Improve a CV honestly · Améliorer un CV avec honnêteté
- [GR-GEN-020](../../01-General-AI/prompts/GR-GEN-020.md) · Prepare questions for an expert interview · Préparer des questions pour un entretien d'expert

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
