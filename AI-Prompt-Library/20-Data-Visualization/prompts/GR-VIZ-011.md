# GR-VIZ-011 · Build a story from data

### Construire un récit à partir de données

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-011)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-011 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Move from a series of charts to an argument that leads to a decision.

**FR.** Passer d'une série de graphiques à un raisonnement qui mène à une décision.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move from a series of charts to an argument that leads to a decision.

# Data supplied
- Indicator values: {{KPI_VALUES}}
- Target audience: {{TARGET_AUDIENCE}}
- Decision needed: {{DECISION_NEEDED}}

# Method
1. State the situation, the tension and the question from {{KPI_VALUES}}.
2. Order three pieces of evidence, from most expected to most surprising.
3. Write the transition between steps.
4. End with {{DECISION_NEEDED}}, its cost and the cost of doing nothing.

# Rules
- Do not force a story the figures do not support.
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Five-step outline with title, evidence and transition sentence.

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
Passer d'une série de graphiques à un raisonnement qui mène à une décision.

# Données fournies
- Valeurs des indicateurs : {{KPI_VALUES}}
- Public visé : {{TARGET_AUDIENCE}}
- Décision attendue : {{DECISION_NEEDED}}

# Méthode
1. Formule la situation, la tension et la question à partir de {{KPI_VALUES}}.
2. Ordonne trois preuves, de la plus attendue à la plus surprenante.
3. Écris la transition entre chaque étape.
4. Termine par {{DECISION_NEEDED}}, son coût et le coût de l'inaction.

# Règles
- Ne force aucune histoire que les chiffres ne soutiennent pas.
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trame en cinq étapes avec titre, preuve et phrase de transition.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Five-step outline with title, evidence and transition sentence.

**FR.** Trame en cinq étapes avec titre, preuve et phrase de transition.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Budget met within 2.5%. Yet advertising overspends. Why did nobody notice? Training savings hide it.

**FR.** Budget respecté à 2,5 % près. Pourtant la publicité dérape. Pourquoi personne ne l'a vu ? Les économies de formation la cachent.

## VALIDATION · VALIDATION

**EN.** Remove one step: if the argument still holds, it was useless.

**FR.** Retirez une étape : si le raisonnement tient encore, elle était inutile.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Telling the order of the analysis instead of the order of the decision.
- Hiding contrary data.

**FR**

- Raconter l'ordre de l'analyse au lieu de l'ordre de la décision.
- Taire une donnée contraire.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with what the audience already believes. Surprise only works after that.
>
> **FR.** Commencez par ce que le public croit déjà. La surprise n'a de force qu'après.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-001](../../25-Executive-Management/prompts/GR-EXE-001.md) · Write a one-page executive summary · Rédiger une synthèse d'une page pour la direction
- [GR-EXE-010](../../25-Executive-Management/prompts/GR-EXE-010.md) · Prepare an important speech · Préparer une prise de parole importante
- [GR-XLS-085](../../04-Excel/prompts/GR-XLS-085.md) · Write the monthly comment for an Excel report · Rédiger le commentaire mensuel d'un reporting Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
