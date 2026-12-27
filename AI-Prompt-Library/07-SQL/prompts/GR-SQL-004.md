# GR-SQL-004 · Compare two periods in a single query

### Comparer deux périodes dans une même requête

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-004)

| Field | Value |
|---|---|
| **ID** | GR-SQL-004 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Show period, reference, gap and change, missing months included.

**FR.** Afficher période, référence, écart et évolution, mois manquants compris.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show period, reference, gap and change, missing months included.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Current period: {{PERIOD_CURRENT}}
- Reference period: {{PERIOD_REFERENCE}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Build the calendar of months to show.
2. Aggregate before comparing.
3. Compute gap and change without dividing by zero.
4. Compare LAG and self-join when a month is missing.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Query, explanation, missing-month case.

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
Afficher période, référence, écart et évolution, mois manquants compris.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Période étudiée : {{PERIOD_CURRENT}}
- Période de référence : {{PERIOD_REFERENCE}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Construis le calendrier des mois à afficher.
2. Agrège avant de comparer.
3. Calcule écart et évolution sans division par zéro.
4. Compare LAG et auto-jointure quand un mois manque.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Requête, explication, cas du mois manquant.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Query, explanation, missing-month case.

**FR.** Requête, explication, cas du mois manquant.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** September missing: LAG compares October with August. A self-join on the month returns NULL, which is honest.

**FR.** Septembre absent : LAG compare octobre à août. L'auto-jointure sur le mois renvoie NULL, ce qui est honnête.

## VALIDATION · VALIDATION

**EN.** Remove a month from the test and look at the next row.

**FR.** Supprimez un mois du test et regardez la ligne suivante.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using LAG on a series with gaps.
- Writing MONTH(date) in the filter and losing the index.

**FR**

- Utiliser LAG sur une série trouée.
- Écrire MONTH(date) dans le filtre et perdre l'index.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A calendar table is worth ten date tricks.
>
> **FR.** Un calendrier dans la base vaut dix astuces de dates.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-010](GR-SQL-010.md) · Find missing records between two tables · Trouver les enregistrements manquants entre deux tables
- [GR-ENG-018](../../02-Prompt-Engineering/prompts/GR-ENG-018.md) · Diagnose a poor AI answer · Diagnostiquer une mauvaise réponse d'IA
- [GR-XLS-046](../../04-Excel/prompts/GR-XLS-046.md) · Spread an annual budget by month · Répartir un budget annuel par mois

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
