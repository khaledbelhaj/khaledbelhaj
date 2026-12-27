# GR-SQL-008 · Convert a query from one dialect to another

### Convertir une requête d'un dialecte à un autre

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-008)

| Field | Value |
|---|---|
| **ID** | GR-SQL-008 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Migrate a query without changing its result.

**FR.** Migrer une requête sans changer son résultat.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SQL_QUERY}}` | SQL query | Requête SQL | SELECT region, SUM(net_amount) FROM sales GROUP BY region · SELECT region, SUM(net_amount) FROM sales GROUP BY region |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{TARGET_DIALECT}}` | Target dialect | Dialecte cible | PostgreSQL · PostgreSQL |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Migrate a query without changing its result.

# Data supplied
- SQL query: {{SQL_QUERY}}
- SQL dialect: {{SQL_DIALECT}}
- Target dialect: {{TARGET_DIALECT}}

# Method
1. List functions, types and syntax specific to {{SQL_DIALECT}}.
2. Write the {{TARGET_DIALECT}} version.
3. Flag behaviour differences: case, integer division, NULL ordering.
4. Suggest three comparison queries.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Converted query, change table, tests.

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
Migrer une requête sans changer son résultat.

# Données fournies
- Requête SQL : {{SQL_QUERY}}
- Dialecte SQL : {{SQL_DIALECT}}
- Dialecte cible : {{TARGET_DIALECT}}

# Méthode
1. Liste fonctions, types et syntaxes propres à {{SQL_DIALECT}}.
2. Écris la version {{TARGET_DIALECT}}.
3. Signale les différences de comportement : casse, division entière, NULL dans les tris.
4. Propose trois requêtes de comparaison.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Requête convertie, table des changements, tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Converted query, change table, tests.

**FR.** Requête convertie, table des changements, tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** SQL Server `TOP 10` becomes `LIMIT 10` in PostgreSQL; `5/2` is 2 in both but 2.5 in MySQL.

**FR.** SQL Server `TOP 10` devient `LIMIT 10` en PostgreSQL ; `5/2` vaut 2 dans les deux, mais 2,5 dans MySQL.

## VALIDATION · VALIDATION

**EN.** Identical results on the same extract, sorted alike.

**FR.** Résultats identiques sur le même extrait, triés pareil.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Converting syntax and forgetting collation.
- Testing without NULL values.

**FR**

- Convertir la syntaxe et oublier la collation.
- Tester sans valeurs NULL.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The differences that hurt do not raise errors. They change the result.
>
> **FR.** Les différences qui font mal ne provoquent pas d'erreur. Elles changent le résultat.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-001](GR-SQL-001.md) · Turn a business question into a SQL query · Traduire une question métier en requête SQL
- [GR-SQL-007](GR-SQL-007.md) · Write SQL data quality tests · Écrire des tests de qualité de données en SQL
- [GR-XPB-003](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-003.md) · Convert a VBA macro to Power Query · Convertir une macro VBA en Power Query

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
