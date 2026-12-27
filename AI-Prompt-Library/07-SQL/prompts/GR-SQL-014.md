# GR-SQL-014 · Generate a SQL test dataset

### Générer un jeu de données SQL de test

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-014)

| Field | Value |
|---|---|
| **ID** | GR-SQL-014 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Create consistent fictitious tables to try queries.

**FR.** Créer des tables fictives cohérentes pour essayer des requêtes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create consistent fictitious tables to try queries.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Data volume: {{DATA_VOLUME}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Write CREATE TABLE with keys and constraints.
2. Generate plausible values with seasonality.
3. Plant four anomalies and list them separately.
4. Fix the random seed.

# Rules
- No real name, e-mail or number; use the example.com domain.
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Creation script, insert script, anomaly answer key.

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
Créer des tables fictives cohérentes pour essayer des requêtes.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Volume de données : {{DATA_VOLUME}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Écris les CREATE TABLE avec clés et contraintes.
2. Génère des valeurs plausibles, avec saisonnalité.
3. Plante quatre anomalies et liste-les à part.
4. Fixe la graine aléatoire.

# Règles
- Aucun nom, e-mail ou numéro réel ; utilise le domaine example.com.
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Script de création, script d'insertion, corrigé des anomalies.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Creation script, insert script, anomaly answer key.

**FR.** Script de création, script d'insertion, corrigé des anomalies.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Anomalies: an order without a customer, a negative price, a future date, a duplicate.

**FR.** Anomalies : une commande sans client, un prix négatif, une date future, un doublon.

## VALIDATION · VALIDATION

**EN.** Two runs give exactly the same data.

**FR.** Deux exécutions donnent exactement les mêmes données.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Spreading sales perfectly at random: nothing to analyse.
- Copying production and "anonymising" names only.

**FR**

- Répartir les ventes au hasard parfait : rien à analyser.
- Copier la production en « anonymisant » les noms seulement.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Tell a small story in the data: one region falling, one product taking off.
>
> **FR.** Racontez une petite histoire dans les données : une région qui décroche, un produit qui explose.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ADV-005](../../27-Advanced-Use-Cases/prompts/GR-ADV-005.md) · Write a reproducible Python analysis script · Écrire un script Python reproductible d'analyse
- [GR-SQL-007](GR-SQL-007.md) · Write SQL data quality tests · Écrire des tests de qualité de données en SQL
- [GR-XPB-036](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-036.md) · Generate a shared Excel and Power BI test set · Générer un jeu de test commun Excel et Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
