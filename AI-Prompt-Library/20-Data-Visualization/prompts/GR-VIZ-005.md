# GR-VIZ-005 · Design an executive summary page

### Dessiner une page de synthèse pour dirigeants

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-005)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-005 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Summarise a business on one page readable in a minute.

**FR.** Résumer une activité en une page lisible en une minute.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Summarise a business on one page readable in a minute.

# Data supplied
- Indicator values: {{KPI_VALUES}}
- Target audience: {{TARGET_AUDIENCE}}
- Current period: {{PERIOD_CURRENT}}

# Method
1. Pick three to five decision-driving items from {{KPI_VALUES}}.
2. For each, write value, comparison and known cause.
3. Suggest the layout: message, figures, evidence, action.
4. Write the main message of {{PERIOD_CURRENT}} in one sentence.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Block mock-up, final texts, items moved to the appendix.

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
Résumer une activité en une page lisible en une minute.

# Données fournies
- Valeurs des indicateurs : {{KPI_VALUES}}
- Public visé : {{TARGET_AUDIENCE}}
- Période étudiée : {{PERIOD_CURRENT}}

# Méthode
1. Choisis dans {{KPI_VALUES}} trois à cinq indicateurs qui engagent une décision.
2. Écris pour chacun la valeur, la comparaison et la cause connue.
3. Propose la disposition : message, chiffres, preuve, action.
4. Rédige le message principal de {{PERIOD_CURRENT}} en une phrase.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Maquette en blocs, textes définitifs, éléments renvoyés en annexe.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Block mock-up, final texts, items moved to the appendix.

**FR.** Maquette en blocs, textes définitifs, éléments renvoyés en annexe.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Revenue grows 7%, but cash falls by almost two thirds. Priority: receivables."

**FR.** « Le chiffre d'affaires progresse de 7 %, mais la trésorerie est divisée par près de trois. Priorité : les créances. »

## VALIDATION · VALIDATION

**EN.** Read the page aloud: it should form an argument.

**FR.** Lisez la page à voix haute : elle doit former un raisonnement.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Filling the available space.
- Giving a figure without a comparison.

**FR**

- Remplir l'espace disponible.
- Donner un chiffre sans comparaison.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An executive remembers one sentence. Choose it before they do.
>
> **FR.** Un dirigeant retient une phrase. Choisissez-la avant lui.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-001](../../25-Executive-Management/prompts/GR-EXE-001.md) · Write a one-page executive summary · Rédiger une synthèse d'une page pour la direction
- [GR-XLS-081](../../04-Excel/prompts/GR-XLS-081.md) · Format a table for management · Mettre en forme un tableau pour la direction
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
