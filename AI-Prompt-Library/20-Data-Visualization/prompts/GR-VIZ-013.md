# GR-VIZ-013 · Spot misleading charts

### Débusquer les graphiques trompeurs

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-013)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-013 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Find what may mislead on a page, even unintentionally.

**FR.** Repérer dans une page ce qui peut induire en erreur, même sans intention.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SCREENSHOT}}` | Screenshot | Capture d'écran | Attach the image without personal data · Joindre l'image sans données personnelles |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find what may mislead on a page, even unintentionally.

# Data supplied
- Screenshot: {{SCREENSHOT}}
- Indicator values: {{KPI_VALUES}}

# Method
1. Check {{SCREENSHOT}} for truncated axes, dual scales, areas, unequal periods and sorting.
2. Recompute proportions with {{KPI_VALUES}}.
3. Explain the wrong conclusion a hurried reader would draw.
4. Suggest the honest version.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of element, risk, wrong conclusion, fix.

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
Repérer dans une page ce qui peut induire en erreur, même sans intention.

# Données fournies
- Capture d'écran : {{SCREENSHOT}}
- Valeurs des indicateurs : {{KPI_VALUES}}

# Méthode
1. Vérifie dans {{SCREENSHOT}} axes tronqués, doubles échelles, aires, périodes inégales, tris.
2. Recalcule les proportions avec {{KPI_VALUES}}.
3. Explique la mauvaise conclusion qu'un lecteur pressé tirerait.
4. Propose la version honnête.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau élément, risque, mauvaise conclusion, correction.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of element, risk, wrong conclusion, fix.

**FR.** Tableau élément, risque, mauvaise conclusion, correction.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Axis from 95 to 100: a rise from 96 to 98 looks like tripling. Fix: zero-based axis for bars, or a line with a stated scale.

**FR.** Axe de 95 à 100 : une hausse de 96 à 98 semble tripler. Correction : axe à zéro pour des barres, ou courbe avec échelle annoncée.

## VALIDATION · VALIDATION

**EN.** Measure two bars with a ruler: the ratio must match the values.

**FR.** Mesurez deux barres à la règle : le rapport doit être celui des valeurs.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Requiring a zero axis for every line chart.
- Blaming the author instead of fixing.

**FR**

- Exiger un axe à zéro pour toutes les courbes.
- Accuser l'auteur au lieu de corriger.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A dual axis can tell any correlation story. Split it into two charts.
>
> **FR.** La double échelle permet de raconter n'importe quelle corrélation. Séparez les deux graphiques.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-001](GR-VIZ-001.md) · Audit a dashboard from a screenshot · Auditer un tableau de bord à partir d'une capture
- [GR-DAX-021](../../06-DAX/prompts/GR-DAX-021.md) · Fix a matrix total that looks wrong · Corriger un total de matrice qui paraît faux
- [GR-SQL-006](../../07-SQL/prompts/GR-SQL-006.md) · Explain a complex SQL query · Expliquer une requête SQL complexe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
