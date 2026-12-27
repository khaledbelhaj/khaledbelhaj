# GR-XLS-062 · Rank items on two axes

### Classer des éléments sur deux axes

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-062)

| Field | Value |
|---|---|
| **ID** | GR-XLS-062 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Sales, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Build a priority matrix from two numeric criteria.

**FR.** Construire une matrice de priorités à partir de deux critères chiffrés.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ITEM_LIST}}` | Item list | Liste des articles | item;family;cost;lead time · article;famille;coût;délai |
| `{{TWO_CRITERIA}}` | Two criteria | Deux critères | Item code and warehouse · Code article et entrepôt |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build a priority matrix from two numeric criteria.

# Data supplied
- Item list: {{ITEM_LIST}}
- Two criteria: {{TWO_CRITERIA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Define {{TWO_CRITERIA}} and their threshold, with a justification.
2. Compute the position of each item in {{ITEM_LIST}}.
3. Name the four areas with an action.
4. Test the effect of a threshold moved by 10%.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, matrix, scatter chart, threshold-sensitive items.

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
Construire une matrice de priorités à partir de deux critères chiffrés.

# Données fournies
- Liste des articles : {{ITEM_LIST}}
- Deux critères : {{TWO_CRITERIA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis {{TWO_CRITERIA}} et leur seuil, avec justification.
2. Calcule la position de chaque élément de {{ITEM_LIST}}.
3. Nomme les quatre zones par une action.
4. Teste l'effet d'un seuil déplacé de 10 %.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, matrice, nuage de points, éléments sensibles au seuil.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, matrix, scatter chart, threshold-sensitive items.

**FR.** Formules, matrice, nuage de points, éléments sensibles au seuil.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Margin and volume: "grow", "fix the price", "keep simple", "stop?".

**FR.** Marge et volume : « développer », « réparer le prix », « garder simple », « arrêter ? ».

## VALIDATION · VALIDATION

**EN.** Each item is in exactly one area.

**FR.** Chaque élément est dans une seule zone.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Picking two related criteria.
- Setting the threshold after seeing the names.

**FR**

- Prendre deux critères liés entre eux.
- Fixer le seuil après avoir vu les noms.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| IF | SI | Excel 2016 or earlier | Available · Disponible |
| MEDIAN | MEDIANE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Name areas with verbs. "Star" and "cash cow" do not say what to do on Monday.
>
> **FR.** Nommez les zones par des verbes. « Étoile » et « vache à lait » ne disent pas quoi faire lundi.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-001](../../14-Supply-Chain/prompts/GR-SCM-001.md) · Classify items with ABC and XYZ · Classer les articles en ABC et XYZ
- [GR-DAX-010](../../06-DAX/prompts/GR-DAX-010.md) · Build a dynamic 80/20 Pareto · Construire un Pareto 80/20 dynamique
- [GR-VIZ-005](../../20-Data-Visualization/prompts/GR-VIZ-005.md) · Design an executive summary page · Dessiner une page de synthèse pour dirigeants

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
