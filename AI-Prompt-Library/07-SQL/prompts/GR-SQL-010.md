# GR-SQL-010 · Find missing records between two tables

### Trouver les enregistrements manquants entre deux tables

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-010)

| Field | Value |
|---|---|
| **ID** | GR-SQL-010 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** List the gaps between two systems meant to hold the same data.

**FR.** Lister les écarts entre deux systèmes censés contenir les mêmes données.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LIST_A}}` | List A | Liste A | Customers from the sales system · Clients du logiciel de vente |
| `{{LIST_B}}` | List B | Liste B | Customers from accounting · Clients de la comptabilité |
| `{{JOIN_KEYS}}` | Matching keys | Clés de rapprochement | Invoice number + date · Numéro de facture + date |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
List the gaps between two systems meant to hold the same data.

# Data supplied
- List A: {{LIST_A}}
- List B: {{LIST_B}}
- Matching keys: {{JOIN_KEYS}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Normalise {{JOIN_KEYS}} before comparing.
2. Write: missing in B, missing in A, different values.
3. Size each category in rows and amount.
4. Suggest causes to check.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
FULL JOIN query or equivalent, summary, causes.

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
Lister les écarts entre deux systèmes censés contenir les mêmes données.

# Données fournies
- Liste A : {{LIST_A}}
- Liste B : {{LIST_B}}
- Clés de rapprochement : {{JOIN_KEYS}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Normalise {{JOIN_KEYS}} avant de comparer.
2. Écris : absent de B, absent de A, valeurs différentes.
3. Chiffre chaque catégorie en lignes et montant.
4. Propose les causes à vérifier.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Requête FULL JOIN ou équivalent, synthèse, causes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** FULL JOIN query or equivalent, summary, causes.

**FR.** Requête FULL JOIN ou équivalent, synthèse, causes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `SELECT l.reference, l.amount FROM ledger l WHERE NOT EXISTS (SELECT 1 FROM bank b WHERE b.description LIKE CONCAT('%', l.reference));` finds the 4 entries not yet at the bank and the 3 grouped into one deposit.

**FR.** `SELECT l.reference, l.amount FROM ledger l WHERE NOT EXISTS (SELECT 1 FROM bank b WHERE b.description LIKE CONCAT('%', l.reference));` trouve les 4 écritures pas encore en banque et les 3 regroupées en une remise.

## VALIDATION · VALIDATION

**EN.** Common + missing = total on each side.

**FR.** Communs + absents = total de chaque côté.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing decimal amounts without tolerance.
- Forgetting duplicates on one side.

**FR**

- Comparer des montants décimaux sans tolérance.
- Oublier les doublons d'un côté.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Bank_Reconciliation.xlsx](../../datasets/Bank_Reconciliation.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Size by amount: 3 missing rows can weigh more than 300.
>
> **FR.** Chiffrez en montant : 3 lignes manquantes peuvent peser plus que 300.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-006](../../04-Excel/prompts/GR-XLS-006.md) · Compare two lists and find differences · Comparer deux listes et trouver les différences
- [GR-XLS-065](../../04-Excel/prompts/GR-XLS-065.md) · Join two tables without VLOOKUP · Fusionner deux tableaux sans RECHERCHEV
- [GR-XLS-052](../../04-Excel/prompts/GR-XLS-052.md) · Analyse time clock records · Analyser des pointages

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
