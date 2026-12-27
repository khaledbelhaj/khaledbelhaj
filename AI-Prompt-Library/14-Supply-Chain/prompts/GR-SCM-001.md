# GR-SCM-001 · Classify items with ABC and XYZ

### Classer les articles en ABC et XYZ

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-001)

| Field | Value |
|---|---|
| **ID** | GR-SCM-001 |
| **CATEGORY** | Supply Chain · Inventory |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Match item management to value and regularity.

**FR.** Adapter la gestion des articles à leur valeur et à leur régularité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{ITEM_LIST}}` | Item list | Liste des articles | item;family;cost;lead time · article;famille;coût;délai |
| `{{CLASS_THRESHOLDS}}` | Class thresholds | Seuils des classes | A up to 80%, B up to 95% · A jusqu'à 80 %, B jusqu'à 95 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Match item management to value and regularity.

# Data supplied
- Stock movements: {{STOCK_MOVEMENTS}}
- Item list: {{ITEM_LIST}}
- Class thresholds: {{CLASS_THRESHOLDS}}

# Method
1. Compute consumed value and running total: A, B, C.
2. Compute monthly variability: X, Y, Z.
3. Cross both axes.
4. Give a management rule per box without multiplying rules.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Matrix with count and value, rules, borderline items.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable logistique qui vérifie les données avant les formules.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Adapter la gestion des articles à leur valeur et à leur régularité.

# Données fournies
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Liste des articles : {{ITEM_LIST}}
- Seuils des classes : {{CLASS_THRESHOLDS}}

# Méthode
1. Calcule la valeur consommée et le cumul : A, B, C.
2. Calcule la variabilité mensuelle : X, Y, Z.
3. Croise les deux axes.
4. Donne une règle de gestion par case, sans multiplier les règles.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Matrice avec nombre et valeur, règles, articles frontière.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Matrix with count and value, rules, borderline items.

**FR.** Matrice avec nombre et valeur, règles, articles frontière.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A: 45 items make 80% of consumption. B: 29. C: 26, including three without any movement.

**FR.** A : 45 articles font 80 % de la consommation. B : 29. C : 26, dont trois sans aucun mouvement.

## VALIDATION · VALIDATION

**EN.** Sum of classes = total items and value.

**FR.** Somme des classes = total des articles et de la valeur.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Classifying by stock value instead of consumption.
- Keeping the same class for three years.

**FR**

- Classer selon la valeur du stock au lieu de la consommation.
- Garder la même classe pendant trois ans.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A C item can stop a plant. Add a separate "critical" flag.
>
> **FR.** Un article C peut arrêter une usine. Ajoutez un repère « critique » à part.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-062](../../04-Excel/prompts/GR-XLS-062.md) · Rank items on two axes · Classer des éléments sur deux axes
- [GR-DAX-011](../../06-DAX/prompts/GR-DAX-011.md) · Segment into ABC classes with adjustable thresholds · Segmenter en classes ABC avec des seuils réglables
- [GR-AGT-004](../../16-AI-Agents/prompts/GR-AGT-004.md) · Management controller agent · Agent contrôleur de gestion

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
