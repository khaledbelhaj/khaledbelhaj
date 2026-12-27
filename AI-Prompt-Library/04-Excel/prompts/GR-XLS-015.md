# GR-XLS-015 · Build running totals and ranks without macros

### Construire un cumul et un rang sans macro

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-015)

| Field | Value |
|---|---|
| **ID** | GR-XLS-015 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Get running total, cumulative share and rank in a growing table.

**FR.** Obtenir cumul, part cumulée et rang dans une table qui grandit.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{SORT_ORDER}}` | Sort order | Ordre de tri | Amount, descending · Montant décroissant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get running total, cumulative share and rank in a growing table.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Sort order: {{SORT_ORDER}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Write the running total per group in {{SORT_ORDER}}.
2. Add cumulative share and rank with a tie rule.
3. Provide a structured table version and a dynamic one.
4. Assess the slowness risk beyond 10,000 rows.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three calculated columns, dynamic version, warning.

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
Obtenir cumul, part cumulée et rang dans une table qui grandit.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Ordre de tri : {{SORT_ORDER}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Écris le cumul par groupe, dans l'ordre {{SORT_ORDER}}.
2. Ajoute part cumulée et rang, avec une règle pour les ex æquo.
3. Fournis une version tableau structuré et une version dynamique.
4. Mesure le risque de lenteur au-delà de 10 000 lignes.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois colonnes calculées, version dynamique, avertissement.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three calculated columns, dynamic version, warning.

**FR.** Trois colonnes calculées, version dynamique, avertissement.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=SUM(INDEX([amount],1):[@amount])` in a table: a running total that survives inserted rows.

**FR.** `=SOMME(INDEX([montant];1):[@montant])` dans un tableau : cumul fiable après insertion de lignes.

## VALIDATION · VALIDATION

**EN.** The last running total equals the total.

**FR.** La dernière valeur du cumul égale le total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Adding the cell above: one insertion breaks the chain.
- Sorting after freezing the ranks.

**FR**

- Additionner la cellule du dessus : une insertion casse la chaîne.
- Trier après avoir figé les rangs.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| INDEX | INDEX | Excel 2016 or earlier | Available · Disponible |
| SCAN | SCAN | Excel 2024, Microsoft 365 | Running total with SUM and an expanding range · Cumul ligne par ligne avec SOMME et une plage extensible |
| RANK.EQ | EQUATION.RANG | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Beyond 20,000 rows, do it in Power Query or Power BI.
>
> **FR.** Au-delà de 20 000 lignes, faites-le dans Power Query ou Power BI.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-003](../../07-SQL/prompts/GR-SQL-003.md) · Compute running totals and ranks with window functions · Calculer cumuls et rangs avec les fonctions de fenêtre
- [GR-DAX-010](../../06-DAX/prompts/GR-DAX-010.md) · Build a dynamic 80/20 Pareto · Construire un Pareto 80/20 dynamique
- [GR-DAX-025](../../06-DAX/prompts/GR-DAX-025.md) · Replace a heavy calculation with window functions · Remplacer un calcul lourd par les fonctions de fenêtre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
