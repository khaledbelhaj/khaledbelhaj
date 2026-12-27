# GR-SQL-007 · Write SQL data quality tests

### Écrire des tests de qualité de données en SQL

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-007)

| Field | Value |
|---|---|
| **ID** | GR-SQL-007 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Build a set of tests that flag a table's defects.

**FR.** Construire une série de tests qui signalent les défauts d'une table.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build a set of tests that flag a table's defects.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Business rules: {{BUSINESS_RULES}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Write one test per rule: uniqueness, completeness, range, reference, consistency.
2. Standardise the output: test, failing rows, status.
3. Combine them with UNION ALL.
4. Add the query showing faulty rows.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Single script, rule table, result reading.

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
Construire une série de tests qui signalent les défauts d'une table.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles métier : {{BUSINESS_RULES}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Écris un test par règle : unicité, complétude, plage, référence, cohérence.
2. Uniformise la sortie : test, lignes en échec, statut.
3. Réunis-les avec UNION ALL.
4. Ajoute la requête qui affiche les lignes fautives.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Script unique, tableau des règles, lecture du résultat.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Single script, rule table, result reading.

**FR.** Script unique, tableau des règles, lecture du résultat.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `SELECT 'closed before opened' AS test, COUNT(*) AS failing FROM tickets WHERE closed_at < opened_at;` returns 3.

**FR.** `SELECT 'closed before opened' AS test, COUNT(*) AS failing FROM tickets WHERE closed_at < opened_at;` renvoie 3.

## VALIDATION · VALIDATION

**EN.** Each test fails on a wrong value introduced on purpose.

**FR.** Chaque test échoue sur une donnée fausse introduite exprès.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Testing keys only.
- Letting a test fail for months.

**FR**

- Tester uniquement les clés.
- Laisser un test échouer pendant des mois.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Customer_Service.xlsx](../../datasets/Customer_Service.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A test that is always red and ignored damages all the others.
>
> **FR.** Un test toujours rouge que personne ne regarde abîme tous les autres.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-012](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-012.md) · Audit data quality before migration · Auditer la qualité des données avant migration
- [GR-SQL-014](GR-SQL-014.md) · Generate a SQL test dataset · Générer un jeu de données SQL de test
- [GR-AGT-011](../../16-AI-Agents/prompts/GR-AGT-011.md) · Data quality agent · Agent de contrôle qualité des données

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
