# GR-PQ-015 · Explain an inherited M query

### Expliquer une requête M héritée

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-015)

| Field | Value |
|---|---|
| **ID** | GR-PQ-015 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Understand a query written by someone else before touching it.

**FR.** Comprendre une requête écrite par quelqu'un d'autre avant d'y toucher.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{M_QUERY}}` | M query | Requête M | let Source = Csv.Document(...) in Source · let Source = Csv.Document(...) in Source |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand a query written by someone else before touching it.

# Data supplied
- M query: {{M_QUERY}}

# Method
1. Summarise the purpose of {{M_QUERY}} in two sentences.
2. Explain each step in plain language with its effect on rows and columns.
3. Flag useless, fragile or dangerous steps.
4. Suggest clear step names.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of step, effect, risk, new name.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste Power Query qui écrit un code M clair et robuste.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comprendre une requête écrite par quelqu'un d'autre avant d'y toucher.

# Données fournies
- Requête M : {{M_QUERY}}

# Méthode
1. Résume le but de {{M_QUERY}} en deux phrases.
2. Explique chaque étape en français simple, avec l'effet sur lignes et colonnes.
3. Signale étapes inutiles, fragiles ou dangereuses.
4. Propose des noms d'étapes clairs.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau étape, effet, risque, nouveau nom.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of step, effect, risk, new name.

**FR.** Tableau étape, effet, risque, nouveau nom.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Filtered Rows1" keeps 2024 only: in 2025 the report will be empty without any message.

**FR.** « Lignes filtrées1 » garde uniquement 2024 : en 2025, le rapport sera vide sans message.

## VALIDATION · VALIDATION

**EN.** Check the stated effect by clicking three random steps.

**FR.** Vérifiez l'effet annoncé en cliquant sur trois étapes au hasard.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Rewriting before understanding.
- Assuming a strange step is useless.

**FR**

- Réécrire avant d'avoir compris.
- Supposer qu'une étape bizarre est inutile.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A strange step often hides a business exception. Ask before deleting.
>
> **FR.** Une étape étrange cache souvent une exception métier. Demandez avant de supprimer.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-070](../../04-Excel/prompts/GR-XLS-070.md) · Explain a long formula · Expliquer une formule longue
- [GR-GEN-007](../../01-General-AI/prompts/GR-GEN-007.md) · Turn technical text into plain language · Transformer un texte technique en langage clair
- [GR-SQL-006](../../07-SQL/prompts/GR-SQL-006.md) · Explain a complex SQL query · Expliquer une requête SQL complexe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
