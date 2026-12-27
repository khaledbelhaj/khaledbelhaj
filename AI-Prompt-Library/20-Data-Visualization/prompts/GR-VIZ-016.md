# GR-VIZ-016 · Choose colours that carry meaning

### Choisir des couleurs qui portent un sens

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-016)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-016 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Give every colour one stable role across the report.

**FR.** Attribuer à chaque couleur un rôle unique et stable dans tout le rapport.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BRAND_COLORS}}` | Brand colours | Couleurs de marque | #071426, #D4AF37 · #071426, #D4AF37 |
| `{{DIMENSION_LIST}}` | Dimensions | Dimensions | Date, customer, product · Date, client, produit |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Give every colour one stable role across the report.

# Data supplied
- Brand colours: {{BRAND_COLORS}}
- Dimensions: {{DIMENSION_LIST}}

# Method
1. Define the roles: reference, selection, alert, neutral, series.
2. Assign {{BRAND_COLORS}} to these roles.
3. Check members of {{DIMENSION_LIST}} that reappear on several pages.
4. Check legibility for common colour-vision deficiencies.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of role, colour, allowed use, forbidden use.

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
Attribuer à chaque couleur un rôle unique et stable dans tout le rapport.

# Données fournies
- Couleurs de marque : {{BRAND_COLORS}}
- Dimensions : {{DIMENSION_LIST}}

# Méthode
1. Définis les rôles : référence, sélection, alerte, neutre, série.
2. Attribue les couleurs de {{BRAND_COLORS}} à ces rôles.
3. Vérifie les membres de {{DIMENSION_LIST}} qui réapparaissent sur plusieurs pages.
4. Contrôle la lisibilité pour les daltonismes courants.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau rôle, couleur, usage permis, usage interdit.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of role, colour, allowed use, forbidden use.

**FR.** Tableau rôle, couleur, usage permis, usage interdit.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Budget always grey, actual in gold, alert in orange with a symbol.

**FR.** Budget toujours en gris, réalisé en or, alerte en orange avec un symbole.

## VALIDATION · VALIDATION

**EN.** Print in black and white: the message stays clear.

**FR.** Imprimez en noir et blanc : le message reste clair.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Changing a region's colour from page to page.
- Using twelve colours in a legend.

**FR**

- Changer la couleur d'une région d'une page à l'autre.
- Utiliser douze couleurs dans une légende.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Grey is the most useful colour in a dashboard.
>
> **FR.** Le gris est la couleur la plus utile d'un tableau de bord.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-004](GR-VIZ-004.md) · Generate an accessible Power BI JSON theme · Générer un thème JSON Power BI accessible
- [GR-DAX-024](../../06-DAX/prompts/GR-DAX-024.md) · Use an inactive relationship at the right time · Utiliser une relation inactive au bon moment
- [GR-PBI-021](../../03-Power-BI/prompts/GR-PBI-021.md) · Design and test row-level security · Concevoir et tester la sécurité au niveau des lignes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
