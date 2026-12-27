# GR-SQL-005 · Optimise a query from its plan

### Optimiser une requête à partir de son plan

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-005)

| Field | Value |
|---|---|
| **ID** | GR-SQL-005 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Reduce a query's time based on its execution plan.

**FR.** Réduire le temps d'une requête en s'appuyant sur le plan d'exécution.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SQL_QUERY}}` | SQL query | Requête SQL | SELECT region, SUM(net_amount) FROM sales GROUP BY region · SELECT region, SUM(net_amount) FROM sales GROUP BY region |
| `{{EXECUTION_PLAN}}` | Execution plan | Plan d'exécution | Paste the text plan · Coller le plan texte |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Reduce a query's time based on its execution plan.

# Data supplied
- SQL query: {{SQL_QUERY}}
- Execution plan: {{EXECUTION_PLAN}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Find the most expensive operation in {{EXECUTION_PLAN}}.
2. Compare estimated and actual rows.
3. Suggest rewrite, then index, then statistics, in that order.
4. State the effect of indexes on writes.

# Rules
- Without an execution plan, give hypotheses and ask for it.
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagnosis, rewritten query, suggested indexes, measuring protocol.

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
Réduire le temps d'une requête en s'appuyant sur le plan d'exécution.

# Données fournies
- Requête SQL : {{SQL_QUERY}}
- Plan d'exécution : {{EXECUTION_PLAN}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Repère l'opération la plus coûteuse d'{{EXECUTION_PLAN}}.
2. Compare lignes estimées et réelles.
3. Propose réécriture, puis index, puis statistiques, dans cet ordre.
4. Indique l'effet des index sur les écritures.

# Règles
- Sans plan d'exécution, donne des hypothèses et demande-le.
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Diagnostic, requête réécrite, index proposés, protocole de mesure.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagnosis, rewritten query, suggested indexes, measuring protocol.

**FR.** Diagnostic, requête réécrite, index proposés, protocole de mesure.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `WHERE YEAR(order_date) = 2025` becomes `WHERE order_date >= '2025-01-01' AND order_date < '2026-01-01'`: the index can be used.

**FR.** `WHERE YEAR(order_date) = 2025` devient `WHERE order_date >= '2025-01-01' AND order_date < '2026-01-01'` : l'index peut servir.

## VALIDATION · VALIDATION

**EN.** Same result, same row count, median time of five runs.

**FR.** Même résultat, même nombre de lignes, temps médian de cinq essais.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Adding one index per slow query.
- Testing on a nearly empty database.

**FR**

- Ajouter un index par requête lente.
- Tester sur une base presque vide.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A 1 to 1,000 gap between estimated and actual rows points to the culprit.
>
> **FR.** Un écart de 1 à 1 000 entre lignes estimées et réelles désigne le coupable.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-018](../../03-Power-BI/prompts/GR-PBI-018.md) · Optimise a DirectQuery report · Optimiser un rapport DirectQuery
- [GR-AUT-003](../../17-Automation/prompts/GR-AUT-003.md) · Modernise a slow macro · Moderniser une macro lente
- [GR-PBI-003](../../03-Power-BI/prompts/GR-PBI-003.md) · Reduce expensive cardinalities · Réduire les cardinalités coûteuses

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
