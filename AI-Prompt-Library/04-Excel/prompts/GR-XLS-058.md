# GR-XLS-058 · Optimise an allocation with Solver

### Optimiser une allocation avec le Solveur

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-058)

| Field | Value |
|---|---|
| **ID** | GR-XLS-058 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Procurement, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find the best split of a limited resource under constraints.

**FR.** Trouver la meilleure répartition d'une ressource limitée sous contraintes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OPTIMIZATION_GOAL}}` | Optimisation goal | Objectif d'optimisation | Minimum cost, 40 hours maximum · Coût minimal, 40 heures maximum |
| `{{RESOURCE_LIMITS}}` | Resource limits | Limites de ressources | 4,600 units a month, 2 teams · 4 600 unités par mois, 2 équipes |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find the best split of a limited resource under constraints.

# Data supplied
- Optimisation goal: {{OPTIMIZATION_GOAL}}
- Resource limits: {{RESOURCE_LIMITS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Formulate {{OPTIMIZATION_GOAL}}: objective cell, variables, constraints.
2. Build the sheet with {{RESOURCE_LIMITS}} visible.
3. Choose and set the solving method.
4. Check that the solution is feasible and explain binding constraints.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet plan, Solver settings, result reading.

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
Trouver la meilleure répartition d'une ressource limitée sous contraintes.

# Données fournies
- Objectif d'optimisation : {{OPTIMIZATION_GOAL}}
- Limites de ressources : {{RESOURCE_LIMITS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Formule {{OPTIMIZATION_GOAL}} : cellule objectif, variables, contraintes.
2. Construis la feuille avec {{RESOURCE_LIMITS}} visibles.
3. Choisis la méthode de résolution et règle-la.
4. Vérifie que la solution est applicable et explique les contraintes qui bloquent.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan de la feuille, paramètres du Solveur, lecture du résultat.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet plan, Solver settings, result reading.

**FR.** Plan de la feuille, paramètres du Solveur, lecture du résultat.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Two products, 100 machine hours: margin per hour, not margin per unit, decides.

**FR.** Deux produits, 100 h de machine : la marge par heure, pas la marge par unité, décide.

## VALIDATION · VALIDATION

**EN.** Move one unit by hand: the objective must get worse.

**FR.** Déplacez une unité à la main : l'objectif doit se dégrader.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting the "integer" or "positive" constraint.
- Using GRG on a linear problem.

**FR**

- Oublier la contrainte « entier » ou « positif ».
- Utiliser GRG sur un problème linéaire.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMPRODUCT | SOMMEPROD | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The binding constraint is worth more than the solution: that is where to invest.
>
> **FR.** La contrainte qui bloque vaut plus que la solution : c'est là qu'il faut investir.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-005](../../07-SQL/prompts/GR-SQL-005.md) · Optimise a query from its plan · Optimiser une requête à partir de son plan
- [GR-XLS-037](GR-XLS-037.md) · Allocate shared costs · Répartir des charges communes
- [GR-CTL-007](../../10-Management-Control/prompts/GR-CTL-007.md) · Analyse profitability by product · Analyser la rentabilité par produit

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
