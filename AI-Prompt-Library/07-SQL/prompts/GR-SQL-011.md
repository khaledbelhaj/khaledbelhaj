# GR-SQL-011 · Walk a hierarchy with a recursive query

### Parcourir une hiérarchie avec une requête récursive

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-011)

| Field | Value |
|---|---|
| **ID** | GR-SQL-011 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Unroll an organisation chart, a bill of materials or a chart of accounts.

**FR.** Dérouler un organigramme, une nomenclature ou un plan de comptes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{HIERARCHY_ROWS}}` | Hierarchy rows | Lignes de la hiérarchie | id;parent;name · id;parent;nom |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{MAX_DEPTH}}` | Maximum depth | Profondeur maximale | 10 · 10 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Unroll an organisation chart, a bill of materials or a chart of accounts.

# Data supplied
- Hierarchy rows: {{HIERARCHY_ROWS}}
- SQL dialect: {{SQL_DIALECT}}
- Maximum depth: {{MAX_DEPTH}}

# Method
1. Identify root, parent link and depth.
2. Write the recursive query with path and level.
3. Add a stop at {{MAX_DEPTH}} and loop detection.
4. Aggregate child values onto parents.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Query, sample output, loop case.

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
Dérouler un organigramme, une nomenclature ou un plan de comptes.

# Données fournies
- Lignes de la hiérarchie : {{HIERARCHY_ROWS}}
- Dialecte SQL : {{SQL_DIALECT}}
- Profondeur maximale : {{MAX_DEPTH}}

# Méthode
1. Identifie racine, lien parent et profondeur.
2. Écris la requête récursive avec chemin et niveau.
3. Ajoute un arrêt à {{MAX_DEPTH}} et la détection de boucle.
4. Agrège les valeurs des enfants sur les parents.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Requête, exemple de sortie, cas de boucle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Query, sample output, loop case.

**FR.** Requête, exemple de sortie, cas de boucle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `WITH RECURSIVE t AS (SELECT id, parent_id, 1 AS lvl FROM org WHERE parent_id IS NULL UNION ALL SELECT o.id, o.parent_id, t.lvl + 1 FROM org o JOIN t ON o.parent_id = t.id WHERE t.lvl < 10) SELECT * FROM t;`

**FR.** `WITH RECURSIVE t AS (SELECT id, parent_id, 1 AS lvl FROM org WHERE parent_id IS NULL UNION ALL SELECT o.id, o.parent_id, t.lvl + 1 FROM org o JOIN t ON o.parent_id = t.id WHERE t.lvl < 10) SELECT * FROM t;`

## VALIDATION · VALIDATION

**EN.** Row count = number of items linked to a root.

**FR.** Nombre de lignes = nombre d'éléments reliés à une racine.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting items without a root.
- Writing RECURSIVE in SQL Server, which rejects it.

**FR**

- Oublier les éléments sans racine.
- Écrire RECURSIVE dans SQL Server, qui ne l'accepte pas.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Count items never reached: those are the real anomalies.
>
> **FR.** Comptez les éléments jamais atteints : ce sont eux, les vraies anomalies.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-012](../../03-Power-BI/prompts/GR-PBI-012.md) · Model a ragged hierarchy · Modéliser une hiérarchie irrégulière
- [GR-PQ-014](../../05-Power-Query/prompts/GR-PQ-014.md) · Read a paginated API properly · Lire une API paginée proprement
- [GR-VIZ-003](../../20-Data-Visualization/prompts/GR-VIZ-003.md) · Choose the right chart for a question · Choisir le bon graphique pour une question

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
