# GR-DAT-001 · Explore an unknown dataset

### Explorer un jeu de données inconnu

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-001)

| Field | Value |
|---|---|
| **ID** | GR-DAT-001 |
| **CATEGORY** | Data Analysis · Explore and understand |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Understand a file's structure, quality and potential before any analysis.

**FR.** Comprendre la structure, la qualité et le potentiel d'un fichier avant toute analyse.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATA_DESCRIPTION}}` | Data description | Description des données | 3,000 orders, 8 columns, 2024-2025 · 3 000 commandes, 8 colonnes, 2024-2025 |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand a file's structure, quality and potential before any analysis.

# Data supplied
- Data description: {{DATA_DESCRIPTION}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. Say what a row represents and how to check it.
2. Describe each column: type, blanks, distinct values, range.
3. List visible anomalies and their severity.
4. Suggest five questions this data can answer and two it cannot.

# Rules
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Dataset sheet, dictionary, anomalies, questions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste de données prudent, qui sépare fait et hypothèse.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comprendre la structure, la qualité et le potentiel d'un fichier avant toute analyse.

# Données fournies
- Description des données : {{DATA_DESCRIPTION}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Dis ce que représente une ligne et comment le vérifier.
2. Décris chaque colonne : type, vides, valeurs distinctes, étendue.
3. Liste les anomalies visibles et leur gravité.
4. Propose cinq questions auxquelles ces données peuvent répondre, et deux auxquelles elles ne peuvent pas.

# Règles
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche du jeu, dictionnaire, anomalies, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Dataset sheet, dictionary, anomalies, questions.

**FR.** Fiche du jeu, dictionnaire, anomalies, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** One row = one order. 12 repeated numbers. Cannot answer: why a customer stopped buying.

**FR.** Une ligne = une commande. 12 numéros répétés. Ne peut pas répondre : pourquoi un client n'achète plus.

## VALIDATION · VALIDATION

**EN.** Row count and a known total match.

**FR.** Le nombre de lignes et un total connu concordent.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Charting before counting rows.
- Trusting a column name.

**FR**

- Faire un graphique avant d'avoir compté les lignes.
- Croire le nom d'une colonne.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Read twenty random rows with your own eyes. No tool replaces that.
>
> **FR.** Lisez vingt lignes au hasard à l'œil nu. Aucun outil ne remplace cela.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-023](../../04-Excel/prompts/GR-XLS-023.md) · Profile an unknown table in five minutes · Profiler un tableau inconnu en cinq minutes
- [GR-SQL-014](../../07-SQL/prompts/GR-SQL-014.md) · Generate a SQL test dataset · Générer un jeu de données SQL de test
- [GR-XPB-013](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-013.md) · Produce a data dictionary from a workbook · Produire un dictionnaire de données depuis un classeur

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
