# GR-SQL-001 · Turn a business question into a SQL query

### Traduire une question métier en requête SQL

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-001)

| Field | Value |
|---|---|
| **ID** | GR-SQL-001 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Get an accurate query for a given dialect, with its logic explained.

**FR.** Obtenir une requête exacte pour un dialecte donné, avec sa logique expliquée.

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
Get an accurate query for a given dialect, with its logic explained.

# Data supplied
- Business request: {{BUSINESS_REQUEST}}
- Table structure: {{TABLE_STRUCTURE}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Restate the question with grain, filters and period.
2. Write the query in {{SQL_DIALECT}} with named steps.
3. Explain each join and its effect on row count.
4. Provide a control query.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Restatement, commented query, check, assumptions.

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
Obtenir une requête exacte pour un dialecte donné, avec sa logique expliquée.

# Données fournies
- Demande métier : {{BUSINESS_REQUEST}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Reformule la question avec grain, filtres et période.
2. Écris la requête en {{SQL_DIALECT}} avec des étapes nommées.
3. Explique chaque jointure et son effet sur le nombre de lignes.
4. Fournis une requête de contrôle.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Reformulation, requête commentée, contrôle, hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Restatement, commented query, check, assumptions.

**FR.** Reformulation, requête commentée, contrôle, hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `SELECT c.region, SUM(s.net_amount) AS sales FROM sales s JOIN customers c ON c.customer_id = s.customer_id GROUP BY c.region ORDER BY sales DESC;`

**FR.** `SELECT c.region, SUM(s.net_amount) AS sales FROM sales s JOIN customers c ON c.customer_id = s.customer_id GROUP BY c.region ORDER BY sales DESC;`

## VALIDATION · VALIDATION

**EN.** The regional total equals the table sum without the join.

**FR.** Le total des régions égale la somme de la table sans jointure.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Not stating the dialect.
- Filtering a left-joined table in WHERE.

**FR**

- Ne pas préciser le dialecte.
- Filtrer dans WHERE une table jointe à gauche.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Always ask for the control query along with the query.
>
> **FR.** Demandez toujours la requête de contrôle en même temps que la requête.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-008](GR-SQL-008.md) · Convert a query from one dialect to another · Convertir une requête d'un dialecte à un autre
- [GR-SQL-006](GR-SQL-006.md) · Explain a complex SQL query · Expliquer une requête SQL complexe
- [GR-DAX-001](../../06-DAX/prompts/GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
