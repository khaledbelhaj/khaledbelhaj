# GR-XLS-011 · List and count unique values

### Lister et compter des valeurs uniques

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-011)

| Field | Value |
|---|---|
| **ID** | GR-XLS-011 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Get a list without duplicates and a distinct count under a filter.

**FR.** Obtenir une liste sans doublon et le nombre de valeurs distinctes selon un filtre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{FILTER_CRITERIA}}` | Filter criteria | Critères de filtre | South region, amount over 1,000 · Région Sud, montant supérieur à 1 000 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a list without duplicates and a distinct count under a filter.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Filter criteria: {{FILTER_CRITERIA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Write the unique list and its count.
2. Adapt to {{FILTER_CRITERIA}}.
3. Explain the difference between "distinct" and "appearing exactly once".
4. Neutralise blank cells.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three formulas, explanation, 2016 alternative.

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
Obtenir une liste sans doublon et le nombre de valeurs distinctes selon un filtre.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Critères de filtre : {{FILTER_CRITERIA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Écris la liste unique et son comptage.
2. Adapte à {{FILTER_CRITERIA}}.
3. Explique la différence entre « distinct » et « présent une seule fois ».
4. Neutralise les cellules vides.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois formules, explication, alternative 2016.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three formulas, explanation, 2016 alternative.

**FR.** Trois formules, explication, alternative 2016.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=COUNTA(UNIQUE(FILTER(Sales[customer_id],YEAR(Sales[order_date])=2025)))`

**FR.** `=NBVAL(UNIQUE(FILTRE(Sales[customer_id];ANNEE(Sales[order_date])=2025)))`

## VALIDATION · VALIDATION

**EN.** Compare with a PivotTable set to "distinct count".

**FR.** Comparez avec un tableau croisé en « nombre distinct ».

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting "Tunis" and "tunis " as two cities.
- Forgetting that COUNTA also counts an error message.

**FR**

- Compter « Tunis » et « tunis  » comme deux villes.
- Oublier que NBVAL compte aussi un message d'erreur.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| UNIQUE | UNIQUE | Excel 2021, Microsoft 365 | Remove Duplicates, or a pivot table · Supprimer les doublons, ou tableau croisé |
| FILTER | FILTRE | Excel 2021, Microsoft 365 | Advanced Filter, or INDEX with AGGREGATE filled down · Filtre avancé, ou INDEX avec AGREGAT recopié vers le bas |
| COUNTA | NBVAL | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If the unique count surprises you, it is almost always a matter of spaces.
>
> **FR.** Si le nombre de valeurs uniques vous surprend, c'est presque toujours un problème d'espaces.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-010](GR-XLS-010.md) · Extract a filtered and sorted view · Extraire une vue filtrée et triée
- [GR-XLS-023](GR-XLS-023.md) · Profile an unknown table in five minutes · Profiler un tableau inconnu en cinq minutes
- [GR-XPB-028](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-028.md) · Prepare a reliable source workbook · Préparer un classeur source fiable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
