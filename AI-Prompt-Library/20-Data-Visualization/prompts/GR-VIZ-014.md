# GR-VIZ-014 · Design a variance analysis page

### Concevoir une page d'analyse d'écarts

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-014)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-014 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Show where a variance comes from, from the total down to the responsible row.

**FR.** Montrer d'où vient un écart, du total jusqu'à la ligne responsable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ACTUAL_MEASURE}}` | Actuals measure | Mesure du réalisé | [Actual Amount] · [Actual Amount] |
| `{{BUDGET_MEASURE}}` | Budget measure | Mesure du budget | [Budget Amount] · [Budget Amount] |
| `{{ANALYSIS_DIMENSION}}` | Analysis dimension | Axe d'analyse | Region · Région |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show where a variance comes from, from the total down to the responsible row.

# Data supplied
- Actuals measure: {{ACTUAL_MEASURE}}
- Budget measure: {{BUDGET_MEASURE}}
- Analysis dimension: {{ANALYSIS_DIMENSION}}

# Method
1. Choose the visual linking {{BUDGET_MEASURE}} to {{ACTUAL_MEASURE}}: waterfall or variance bars.
2. Sort {{ANALYSIS_DIMENSION}} by absolute impact.
3. Show how increases and decreases offset each other.
4. Add a comment area with owner and action.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mock-up, visual settings, colour rule, comment area.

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
Montrer d'où vient un écart, du total jusqu'à la ligne responsable.

# Données fournies
- Mesure du réalisé : {{ACTUAL_MEASURE}}
- Mesure du budget : {{BUDGET_MEASURE}}
- Axe d'analyse : {{ANALYSIS_DIMENSION}}

# Méthode
1. Choisis le visuel qui relie {{BUDGET_MEASURE}} à {{ACTUAL_MEASURE}} : cascade ou barres d'écart.
2. Trie {{ANALYSIS_DIMENSION}} par impact absolu.
3. Montre les compensations entre hausses et baisses.
4. Ajoute une zone de commentaire avec responsable et action.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Maquette, réglages des visuels, règle de couleur, zone de commentaire.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mock-up, visual settings, colour rule, comment area.

**FR.** Maquette, réglages des visuels, règle de couleur, zone de commentaire.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Marketing +22,311 and HR -39,240: the total reassures, the page shows both.

**FR.** Marketing +22 311 et RH -39 240 : le total rassure, la page montre les deux.

## VALIDATION · VALIDATION

**EN.** The bars add up to the total variance.

**FR.** La somme des barres égale l'écart total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Sorting alphabetically.
- Showing percentages only: +200% on 100 TND takes the whole screen.

**FR**

- Trier par ordre alphabétique.
- Afficher seulement des pourcentages : +200 % sur 100 TND occupe tout l'écran.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show variance in value, percentage in small. Money decides, not the ratio.
>
> **FR.** Affichez l'écart en valeur, le pourcentage en petit. L'argent décide, pas le ratio.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-005](../../10-Management-Control/prompts/GR-CTL-005.md) · Write a useful management comment · Écrire un commentaire de gestion utile
- [GR-XLS-033](../../04-Excel/prompts/GR-XLS-033.md) · Compare budget and actuals with commentary · Comparer budget et réalisé avec commentaire
- [GR-XPB-009](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
