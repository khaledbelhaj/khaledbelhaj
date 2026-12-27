# GR-DAX-018 · Use field parameters

### Exploiter les paramètres de champs

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-018)

| Field | Value |
|---|---|
| **ID** | GR-DAX-018 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Let users choose the axis or the metric without multiplying pages.

**FR.** Laisser l'utilisateur choisir l'axe ou l'indicateur sans multiplier les pages.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{DIMENSION_LIST}}` | Dimensions | Dimensions | Date, customer, product · Date, client, produit |
| `{{VISUAL_DESCRIPTION}}` | Visual description | Description du visuel | Pie chart of 9 regions · Camembert de 9 régions |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Let users choose the axis or the metric without multiplying pages.

# Data supplied
- Measure list: {{MEASURE_LIST}}
- Dimensions: {{DIMENSION_LIST}}
- Visual description: {{VISUAL_DESCRIPTION}}

# Method
1. Pick options from {{MEASURE_LIST}} and {{DIMENSION_LIST}} that answer a real question.
2. Write the parameter table with labels and order.
3. Create the title measure that follows the choice.
4. Check formats when mixing amounts and percentages.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Parameter code, title, options dropped and why.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Laisser l'utilisateur choisir l'axe ou l'indicateur sans multiplier les pages.

# Données fournies
- Liste des mesures : {{MEASURE_LIST}}
- Dimensions : {{DIMENSION_LIST}}
- Description du visuel : {{VISUAL_DESCRIPTION}}

# Méthode
1. Choisis dans {{MEASURE_LIST}} et {{DIMENSION_LIST}} les options qui répondent à une vraie question.
2. Écris la table du paramètre avec libellés et ordre.
3. Crée la mesure de titre qui suit le choix.
4. Vérifie les formats quand on mélange montants et pourcentages.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code du paramètre, titre, options écartées et pourquoi.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Parameter code, title, options dropped and why.

**FR.** Code du paramètre, titre, options écartées et pourquoi.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Axis = { ("Region", NAMEOF('Customers'[region]), 0), ("Category", NAMEOF('Products'[category]), 1) }`

**FR.** `Axis = { ("Region", NAMEOF('Customers'[region]), 0), ("Category", NAMEOF('Products'[category]), 1) }`

## VALIDATION · VALIDATION

**EN.** Try each option: title, format and sort must stay right.

**FR.** Essayez chaque option : titre, format et tri doivent rester justes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Offering fifteen choices.
- Leaving a stacked chart with a rate.

**FR**

- Offrir quinze choix.
- Laisser un graphique empilé avec un taux.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Four options at most. Beyond that, users search instead of understanding.
>
> **FR.** Quatre options au maximum. Au-delà, l'utilisateur cherche au lieu de comprendre.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-020](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-020.md) · Move Excel parameters to Power BI · Déplacer des paramètres Excel vers des paramètres Power BI
- [GR-XPB-037](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-037.md) · Align formats between Excel and Power BI · Harmoniser les formats entre Excel et Power BI
- [GR-VIZ-003](../../20-Data-Visualization/prompts/GR-VIZ-003.md) · Choose the right chart for a question · Choisir le bon graphique pour une question

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
