# GR-XLS-088 · Build an Excel upskilling plan

### Construire un plan de montée en compétence Excel

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-088)

| Field | Value |
|---|---|
| **ID** | GR-XLS-088 |
| **CATEGORY** | Excel · Reporting and Copilot |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Move from an observed level to a goal with exercises taken from real work.

**FR.** Passer d'un niveau constaté à un objectif, avec des exercices tirés du travail réel.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SKILL_LEVEL}}` | Level | Niveau | Beginner · Débutant |
| `{{LEARNING_GOAL}}` | Learning goal | But d'apprentissage | Build a Power BI report alone · Créer un rapport Power BI seul |
| `{{MANUAL_STEPS}}` | Manual steps | Étapes manuelles | Copy 12 files, fix the dates · Copier 12 fichiers, corriger les dates |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move from an observed level to a goal with exercises taken from real work.

# Data supplied
- Level: {{SKILL_LEVEL}}
- Learning goal: {{LEARNING_GOAL}}
- Manual steps: {{MANUAL_STEPS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Ask five questions that truly locate {{SKILL_LEVEL}}.
2. Choose concepts that save time on {{MANUAL_STEPS}}.
3. Build a four-week plan at twenty minutes a day.
4. End with a practical test.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagnosis, week-by-week plan, test, grid.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Passer d'un niveau constaté à un objectif, avec des exercices tirés du travail réel.

# Données fournies
- Niveau : {{SKILL_LEVEL}}
- But d'apprentissage : {{LEARNING_GOAL}}
- Étapes manuelles : {{MANUAL_STEPS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Pose cinq questions qui situent vraiment {{SKILL_LEVEL}}.
2. Choisis les notions qui font gagner du temps sur {{MANUAL_STEPS}}.
3. Construis un plan de quatre semaines à vingt minutes par jour.
4. Termine par une épreuve pratique.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Diagnostic, plan semaine par semaine, épreuve, grille.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagnosis, week-by-week plan, test, grid.

**FR.** Diagnostic, plan semaine par semaine, épreuve, grille.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Week 2: replace your Monday copy-paste with a structured table and SUMIFS.

**FR.** Semaine 2 : remplacer votre copier-coller du lundi par un tableau structuré et SOMME.SI.ENS.

## VALIDATION · VALIDATION

**EN.** The test is passed without help and on another file.

**FR.** L'épreuve est réussie sans aide et sur un autre fichier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Learning fifty functions.
- Practising on data unrelated to the job.

**FR**

- Apprendre cinquante fonctions.
- S'exercer sur des données sans rapport avec son métier.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ten well-mastered functions cover most of a management job.
>
> **FR.** Dix fonctions bien maîtrisées couvrent l'essentiel d'un métier de gestion.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-010](../../19-Training-Education/prompts/GR-TRN-010.md) · Build a personal learning path · Construire un parcours d'apprentissage personnel
- [GR-DAX-029](../../06-DAX/prompts/GR-DAX-029.md) · Generate a DAX answer key for training · Générer un corrigé DAX pour une formation
- [GR-GEN-018](../../01-General-AI/prompts/GR-GEN-018.md) · Plan a realistic working week · Planifier une semaine de travail réaliste

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
