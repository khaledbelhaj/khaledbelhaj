# GR-SQL-006 · Explain a complex SQL query

### Expliquer une requête SQL complexe

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-006)

| Field | Value |
|---|---|
| **ID** | GR-SQL-006 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Understand an existing query and spot its traps.

**FR.** Comprendre une requête existante et repérer ses pièges.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SQL_QUERY}}` | SQL query | Requête SQL | SELECT region, SUM(net_amount) FROM sales GROUP BY region · SELECT region, SUM(net_amount) FROM sales GROUP BY region |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand an existing query and spot its traps.

# Data supplied
- SQL query: {{SQL_QUERY}}
- Table structure: {{TABLE_STRUCTURE}}

# Method
1. Summarise the result in one sentence: "one row = ...".
2. Explain in logical execution order.
3. Follow the row count at each join.
4. Flag NULLs, duplicates and misleading filters.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sentence, steps, join diagram, traps.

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
Comprendre une requête existante et repérer ses pièges.

# Données fournies
- Requête SQL : {{SQL_QUERY}}
- Structure de la table : {{TABLE_STRUCTURE}}

# Méthode
1. Résume le résultat en une phrase : « une ligne = ... ».
2. Explique dans l'ordre logique d'exécution.
3. Suis le nombre de lignes à chaque jointure.
4. Signale NULL, doublons et filtres trompeurs.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Phrase, étapes, schéma des jointures, pièges.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sentence, steps, join diagram, traps.

**FR.** Phrase, étapes, schéma des jointures, pièges.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `NOT IN (SELECT supplier_id FROM offers)` returns nothing if one value is NULL. Prefer NOT EXISTS.

**FR.** `NOT IN (SELECT supplier_id FROM offers)` ne renvoie rien si une valeur est NULL. Préférer NOT EXISTS.

## VALIDATION · VALIDATION

**EN.** Run each named step separately.

**FR.** Exécutez chaque étape nommée séparément.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading the query top to bottom.
- Ignoring NULL values.

**FR**

- Lire la requête de haut en bas.
- Ignorer les valeurs NULL.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with FROM. SELECT is almost the last thing the engine does.
>
> **FR.** Commencez par FROM. SELECT est la dernière chose que le moteur fait, ou presque.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-001](GR-SQL-001.md) · Turn a business question into a SQL query · Traduire une question métier en requête SQL
- [GR-XLS-070](../../04-Excel/prompts/GR-XLS-070.md) · Explain a long formula · Expliquer une formule longue
- [GR-XLS-065](../../04-Excel/prompts/GR-XLS-065.md) · Join two tables without VLOOKUP · Fusionner deux tableaux sans RECHERCHEV

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
