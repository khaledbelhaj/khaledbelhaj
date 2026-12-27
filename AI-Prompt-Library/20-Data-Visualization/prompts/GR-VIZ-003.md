# GR-VIZ-003 · Choose the right chart for a question

### Choisir le bon graphique pour une question

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-003)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-003 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Match question, data and chart, with options to avoid.

**FR.** Associer question, données et graphique, avec les options à éviter.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Match question, data and chart, with options to avoid.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. Classify each item in {{BUSINESS_QUESTIONS}}: compare, track, split, relate, distribute.
2. Suggest the simplest chart that answers it with {{SAMPLE_ROWS}}.
3. Name the tempting but misleading option.
4. Write the title as a conclusion.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of question, type, chart, avoid, title.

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
Associer question, données et graphique, avec les options à éviter.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Classe chaque question de {{BUSINESS_QUESTIONS}} : comparer, suivre, répartir, relier, distribuer.
2. Propose le graphique le plus simple qui y répond avec {{SAMPLE_ROWS}}.
3. Cite l'option tentante mais trompeuse.
4. Écris le titre sous forme de conclusion.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau question, type, graphique, à éviter, titre.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of question, type, chart, avoid, title.

**FR.** Tableau question, type, graphique, à éviter, titre.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Which region is falling behind?": sorted horizontal bars. Avoid: six overlapping lines.

**FR.** « Quelle région décroche ? » : barres horizontales triées. À éviter : six courbes superposées.

## VALIDATION · VALIDATION

**EN.** A reader answers the question without asking another one.

**FR.** Un lecteur répond à la question sans poser d'autre question.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Choosing the chart before the question.
- Using a pie chart beyond three slices.

**FR**

- Choisir le graphique avant la question.
- Utiliser un camembert au-delà de trois parts.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** When in doubt, use a sorted bar. Rarely spectacular, almost always understood.
>
> **FR.** En cas de doute, une barre triée. Elle est rarement spectaculaire et presque toujours comprise.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-086](../../04-Excel/prompts/GR-XLS-086.md) · Create Excel charts that update themselves · Créer des graphiques Excel qui se mettent à jour
- [GR-XLS-024](../../04-Excel/prompts/GR-XLS-024.md) · Design a PivotTable that answers a question · Concevoir un tableau croisé qui répond à une question
- [GR-XPB-042](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-042.md) · Split work between Copilot in Excel and in Power BI · Répartir le travail entre Copilot Excel et Copilot Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
