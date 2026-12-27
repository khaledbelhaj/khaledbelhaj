# GR-SQL-003 · Compute running totals and ranks with window functions

### Calculer cumuls et rangs avec les fonctions de fenêtre

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-003)

| Field | Value |
|---|---|
| **ID** | GR-SQL-003 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Produce running total, share and rank without repeated subqueries.

**FR.** Produire cumul, part et rang sans sous-requêtes répétées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_REQUEST}}` | Business request | Demande métier | Sales by region, returns deducted, year 2025 · Ventes par région, retours déduits, année 2025 |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce running total, share and rank without repeated subqueries.

# Data supplied
- Business request: {{BUSINESS_REQUEST}}
- Table structure: {{TABLE_STRUCTURE}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Choose PARTITION BY and ORDER BY with reasons.
2. Write running total, share of total and rank.
3. Specify a ROWS frame rather than RANGE and explain why.
4. Handle ties.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Query, frame explanation, expected result on five rows.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste SQL rigoureux qui surveille le nombre de lignes.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Produire cumul, part et rang sans sous-requêtes répétées.

# Données fournies
- Demande métier : {{BUSINESS_REQUEST}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Choisis PARTITION BY et ORDER BY en les justifiant.
2. Écris cumul, part du total et rang.
3. Précise le cadre ROWS plutôt que RANGE et pourquoi.
4. Traite les ex æquo.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Requête, explication du cadre, résultat attendu sur cinq lignes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Query, frame explanation, expected result on five rows.

**FR.** Requête, explication du cadre, résultat attendu sur cinq lignes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `SUM(amount) OVER (PARTITION BY region ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`

**FR.** `SUM(amount) OVER (PARTITION BY region ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`

## VALIDATION · VALIDATION

**EN.** The last running total of each group equals its total.

**FR.** Le dernier cumul de chaque groupe égale son total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting the frame: default RANGE adds ties together.
- Filtering a rank in WHERE.

**FR**

- Oublier le cadre : le mode RANGE par défaut additionne les ex æquo.
- Filtrer un rang dans WHERE.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Read OVER as "looking at these rows, in this order".
>
> **FR.** Lisez OVER comme « en regardant ces lignes, dans cet ordre ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-015](../../04-Excel/prompts/GR-XLS-015.md) · Build running totals and ranks without macros · Construire un cumul et un rang sans macro
- [GR-DAX-025](../../06-DAX/prompts/GR-DAX-025.md) · Replace a heavy calculation with window functions · Remplacer un calcul lourd par les fonctions de fenêtre
- [GR-DAX-010](../../06-DAX/prompts/GR-DAX-010.md) · Build a dynamic 80/20 Pareto · Construire un Pareto 80/20 dynamique

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
