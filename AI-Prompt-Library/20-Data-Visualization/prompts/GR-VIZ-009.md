# GR-VIZ-009 · Check a report's accessibility

### Vérifier l'accessibilité d'un rapport

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-009)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-009 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Make the report usable by keyboard, with a screen reader and without colour perception.

**FR.** Rendre le rapport utilisable au clavier, avec un lecteur d'écran et sans percevoir les couleurs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VISUAL_LIST}}` | Visual list | Liste des visuels | 4 cards, 1 line chart, 1 matrix · 4 cartes, 1 courbe, 1 matrice |
| `{{THEME_COLORS}}` | Theme colours | Couleurs du thème | #071426, #D4AF37, #5AA9E6 · #071426, #D4AF37, #5AA9E6 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make the report usable by keyboard, with a screen reader and without colour perception.

# Data supplied
- Visual list: {{VISUAL_LIST}}
- Theme colours: {{THEME_COLORS}}

# Method
1. Check the contrast of {{THEME_COLORS}} against WCAG 2.2 AA.
2. Write alt text for each visual in {{VISUAL_LIST}}: conclusion, not description.
3. Set the tab order and hide decorative items.
4. Spot any information carried by colour alone.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of visual, problem, fix, alt text; tab order.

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
Rendre le rapport utilisable au clavier, avec un lecteur d'écran et sans percevoir les couleurs.

# Données fournies
- Liste des visuels : {{VISUAL_LIST}}
- Couleurs du thème : {{THEME_COLORS}}

# Méthode
1. Contrôle les contrastes de {{THEME_COLORS}} selon WCAG 2.2 AA.
2. Écris le texte de remplacement de chaque visuel de {{VISUAL_LIST}} : conclusion, pas description.
3. Fixe l'ordre de tabulation et masque les éléments décoratifs.
4. Repère toute information portée par la seule couleur.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau visuel, problème, correction, texte de remplacement ; ordre de tabulation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of visual, problem, fix, alt text; tab order.

**FR.** Tableau visuel, problème, correction, texte de remplacement ; ordre de tabulation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Alt text: "Carrier C delays to the South reach 91% of shipments, against 4% for A."

**FR.** Texte : « Les retards du transporteur C vers le Sud atteignent 91 % des envois, contre 4 % pour A. »

## VALIDATION · VALIDATION

**EN.** Go through the page with the keyboard only, then in greyscale.

**FR.** Parcourez la page au clavier seul, puis en niveaux de gris.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "bar chart" as alt text.
- Leaving a red-green gradient.

**FR**

- Écrire « graphique en barres » comme texte de remplacement.
- Laisser un dégradé rouge-vert.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An accessible report also reads better on a tired projector.
>
> **FR.** Un rapport accessible se lit aussi mieux sur un vidéoprojecteur fatigué.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-004](GR-VIZ-004.md) · Generate an accessible Power BI JSON theme · Générer un thème JSON Power BI accessible
- [GR-XPB-021](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-021.md) · Replace complex conditional formatting · Remplacer une mise en forme conditionnelle complexe
- [GR-PQ-011](../../05-Power-Query/prompts/GR-PQ-011.md) · Unpivot a cross-tab with two header rows · Dépivoter un tableau croisé à double en-tête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
