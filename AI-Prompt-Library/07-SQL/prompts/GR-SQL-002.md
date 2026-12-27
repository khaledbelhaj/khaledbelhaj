# GR-SQL-002 · Deduplicate a table with a clear rule

### Dédoublonner une table avec une règle claire

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-002)

| Field | Value |
|---|---|
| **ID** | GR-SQL-002 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Keep a single row per key using an explained priority.

**FR.** Garder une seule ligne par clé, selon une priorité expliquée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{JOIN_KEYS}}` | Matching keys | Clés de rapprochement | Invoice number + date · Numéro de facture + date |
| `{{KEEP_RULE}}` | Keep rule | Règle de conservation | Keep the latest row · Garder la ligne la plus récente |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Keep a single row per key using an explained priority.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Matching keys: {{JOIN_KEYS}}
- Keep rule: {{KEEP_RULE}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Count duplicates by {{JOIN_KEYS}} first.
2. Check whether they are strictly identical.
3. Write the selection with ROW_NUMBER following {{KEEP_RULE}}.
4. Show discarded rows before any deletion.

# Rules
- Provide SELECT statements; no DELETE without an explicit request.
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three queries: count, selection, discarded rows.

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
Garder une seule ligne par clé, selon une priorité expliquée.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Clés de rapprochement : {{JOIN_KEYS}}
- Règle de conservation : {{KEEP_RULE}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Compte d'abord les doublons par {{JOIN_KEYS}}.
2. Vérifie s'ils sont strictement identiques.
3. Écris la sélection avec ROW_NUMBER selon {{KEEP_RULE}}.
4. Montre les lignes écartées avant toute suppression.

# Règles
- Fournis des SELECT ; aucun DELETE sans demande explicite.
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois requêtes : comptage, sélection, lignes écartées.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three queries: count, selection, discarded rows.

**FR.** Trois requêtes : comptage, sélection, lignes écartées.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `WITH r AS (SELECT s.*, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY order_date) AS rn FROM sales s) SELECT COUNT(*) AS kept FROM r WHERE rn = 1;` returns 2,988 out of 3,000.

**FR.** `WITH r AS (SELECT s.*, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY order_date) AS rn FROM sales s) SELECT COUNT(*) AS kept FROM r WHERE rn = 1;` donne 2 988 sur 3 000.

## VALIDATION · VALIDATION

**EN.** Kept + discarded rows = initial rows.

**FR.** Lignes gardées + écartées = lignes initiales.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using DISTINCT to hide a faulty join.
- Forgetting a stable sort criterion.

**FR**

- Utiliser DISTINCT pour masquer une jointure fautive.
- Oublier un critère de tri stable.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A DISTINCT that "fixes the problem" almost always hides a bad join.
>
> **FR.** DISTINCT qui « règle le problème » cache presque toujours une mauvaise jointure.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-018](../../04-Excel/prompts/GR-XLS-018.md) · Find duplicates and decide which to keep · Repérer les doublons et décider lequel garder
- [GR-PQ-017](../../05-Power-Query/prompts/GR-PQ-017.md) · Merge queries without multiplying rows · Fusionner des requêtes sans multiplier les lignes
- [GR-XLS-065](../../04-Excel/prompts/GR-XLS-065.md) · Join two tables without VLOOKUP · Fusionner deux tableaux sans RECHERCHEV

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
