# GR-XLS-085 · Write the monthly comment for an Excel report

### Rédiger le commentaire mensuel d'un reporting Excel

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-085)

| Field | Value |
|---|---|
| **ID** | GR-XLS-085 |
| **CATEGORY** | Excel · Reporting and Copilot |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Produce a short, numeric comment that helps decisions.

**FR.** Produire un commentaire court, chiffré et utile à la décision.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a short, numeric comment that helps decisions.

# Data supplied
- Indicator values: {{KPI_VALUES}}
- Known events: {{KNOWN_EVENTS}}
- Target audience: {{TARGET_AUDIENCE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Keep the three largest changes in value from {{KPI_VALUES}}.
2. Link them to {{KNOWN_EVENTS}} only if the link is established.
3. Write: fact, cause, next step.
4. End with an expected decision.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
120 words at most, three paragraphs, one decision.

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
Produire un commentaire court, chiffré et utile à la décision.

# Données fournies
- Valeurs des indicateurs : {{KPI_VALUES}}
- Événements connus : {{KNOWN_EVENTS}}
- Public visé : {{TARGET_AUDIENCE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Retiens les trois variations les plus fortes en valeur de {{KPI_VALUES}}.
2. Relie-les à {{KNOWN_EVENTS}} seulement si le lien est établi.
3. Écris : fait, cause, suite.
4. Termine par une décision attendue.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
120 mots au maximum, trois paragraphes, une décision.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** 120 words at most, three paragraphs, one decision.

**FR.** 120 mots au maximum, trois paragraphes, une décision.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Advertising is 22k over since April. The team confirms two unbudgeted campaigns. Decision: settle before the 15th."

**FR.** « La publicité dépasse de 22 k depuis avril. Le service confirme deux campagnes non budgétées. Décision : arbitrer avant le 15. »

## VALIDATION · VALIDATION

**EN.** Every figure in the text exists in the table.

**FR.** Chaque chiffre du texte existe dans le tableau.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reusing last month's comment.
- Writing "globally stable".

**FR**

- Reprendre le commentaire du mois dernier.
- Écrire « globalement stable ».

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If the comment stays true for another month, it says nothing.
>
> **FR.** Si le commentaire reste vrai en changeant de mois, il ne dit rien.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-005](../../10-Management-Control/prompts/GR-CTL-005.md) · Write a useful management comment · Écrire un commentaire de gestion utile
- [GR-XPB-045](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-045.md) · Write one comment for a report and a workbook · Écrire le commentaire commun d'un rapport et d'un classeur
- [GR-AGT-012](../../16-AI-Agents/prompts/GR-AGT-012.md) · Document watch agent · Agent de veille documentaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
