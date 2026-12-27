# GR-VIZ-010 · Create a wireframe before building

### Créer un wireframe avant de développer

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-010)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-010 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Get a page structure approved before writing the first measure.

**FR.** Faire valider la structure d'une page avant d'écrire la première mesure.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{PAGE_SIZE}}` | Page size | Taille de page | 1280 × 720 · 1280 × 720 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a page structure approved before writing the first measure.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Page size: {{PAGE_SIZE}}

# Method
1. Turn {{BUSINESS_QUESTIONS}} into areas with a written title.
2. Draw the grid in text for a {{PAGE_SIZE}} page.
3. Offer a second version with a different stance.
4. List the questions to ask during approval.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two text mock-ups, differences, questions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Faire valider la structure d'une page avant d'écrire la première mesure.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Taille de page : {{PAGE_SIZE}}

# Méthode
1. Transforme {{BUSINESS_QUESTIONS}} en zones avec un titre rédigé.
2. Dessine la grille en texte pour une page {{PAGE_SIZE}}.
3. Propose une seconde version au parti pris différent.
4. Liste les questions à poser pendant la validation.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Deux maquettes en texte, différences, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two text mock-ups, differences, questions.

**FR.** Deux maquettes en texte, différences, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `[Key message ........ 12] [KPI 3][KPI 3][KPI 3][KPI 3] [Trend 8][Causes 4]`

**FR.** `[Message clé ........ 12] [KPI 3][KPI 3][KPI 3][KPI 3] [Tendance 8][Causes 4]`

## VALIDATION · VALIDATION

**EN.** The requester explains the page to a colleague from the sketch alone.

**FR.** Le demandeur explique la page à un collègue avec le seul croquis.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing a wireframe already coloured: the discussion shifts to colours.
- Showing only one version.

**FR**

- Présenter un wireframe déjà colorié : la discussion part sur les couleurs.
- Ne montrer qu'une version.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Paper costs ten minutes. Redesigning a delivered report costs a week.
>
> **FR.** Le papier coûte dix minutes. La refonte d'un rapport livré coûte une semaine.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-001](../../18-Power-Automate/prompts/GR-PAU-001.md) · Describe a Power Automate flow before building it · Décrire un flux Power Automate avant de le créer
- [GR-VIZ-021](GR-VIZ-021.md) · Compare two mock-ups with a scorecard · Comparer deux maquettes avec une grille
- [GR-XPB-031](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-031.md) · Create an Excel vs Power BI control page · Créer une page de contrôle Excel contre Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
