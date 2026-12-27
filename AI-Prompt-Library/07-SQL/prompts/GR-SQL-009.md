# GR-SQL-009 · Build a reporting view for Power BI

### Construire une vue de reporting pour Power BI

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-009)

| Field | Value |
|---|---|
| **ID** | GR-SQL-009 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Give Power BI a clean, stable and documented source.

**FR.** Fournir à Power BI une source propre, stable et documentée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Give Power BI a clean, stable and documented source.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Business questions: {{BUSINESS_QUESTIONS}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Set the grain and the columns really needed.
2. Write fact and dimension views.
3. Name clearly, type and avoid SELECT *.
4. Plan read rights and a change rule.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
View scripts, dictionary, rights, check.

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
Fournir à Power BI une source propre, stable et documentée.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Questions métier : {{BUSINESS_QUESTIONS}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Fixe le grain et les colonnes réellement utiles.
2. Écris les vues de faits et de dimensions.
3. Nomme clairement, type et évite SELECT *.
4. Prévois droits de lecture et règle de changement.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Scripts des vues, dictionnaire, droits, contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** View scripts, dictionary, rights, check.

**FR.** Scripts des vues, dictionnaire, droits, contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `CREATE VIEW v_fact_sales AS SELECT order_id, order_date, customer_id, product_id, quantity, net_amount, cost_amount FROM sales;`

**FR.** `CREATE VIEW v_fact_sales AS SELECT order_id, order_date, customer_id, product_id, quantity, net_amount, cost_amount FROM sales;`

## VALIDATION · VALIDATION

**EN.** View row count = stated grain.

**FR.** Nombre de lignes de la vue = grain annoncé.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stacking views on views.
- Putting an ORDER BY in the view.

**FR**

- Empiler des vues sur des vues.
- Mettre un ORDER BY dans la vue.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A view is a contract. Add columns, never rename one without warning.
>
> **FR.** La vue est un contrat. Ajoutez des colonnes, n'en renommez jamais sans prévenir.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-010](../../04-Excel/prompts/GR-XLS-010.md) · Extract a filtered and sorted view · Extraire une vue filtrée et triée
- [GR-XPB-016](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-COP-010](../../15-Microsoft-Copilot/prompts/GR-COP-010.md) · Prepare your day with Copilot · Préparer sa journée avec Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
