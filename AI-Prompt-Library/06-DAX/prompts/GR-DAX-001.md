# GR-DAX-001 · Write a DAX measure together with its tests

### Écrire une mesure DAX accompagnée de ses tests

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-001)

| Field | Value |
|---|---|
| **ID** | GR-DAX-001 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Get a DAX measure that fits the real model, delivered with three numeric tests.

**FR.** Obtenir une mesure DAX exacte sur le modèle réel, livrée avec trois tests chiffrés.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{KPI_DEFINITION}}` | Indicator definition | Définition de l'indicateur | On-time deliveries ÷ total deliveries · Livraisons à l'heure ÷ livraisons totales |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a DAX measure that fits the real model, delivered with three numeric tests.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Indicator definition: {{KPI_DEFINITION}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. Restate {{KPI_DEFINITION}} in one sentence: what, at which grain, with which filters.
2. Write the measure with named variables, using only the tables and columns in {{MODEL_SCHEMA}}.
3. Work out the result by hand on {{SAMPLE_ROWS}}: total, one row, one blank case.
4. Flag every assumption about relationships or grain.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Definition, commented DAX code, table of 3 tests (context, expected, reason), assumptions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir une mesure DAX exacte sur le modèle réel, livrée avec trois tests chiffrés.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Définition de l'indicateur : {{KPI_DEFINITION}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Reformule {{KPI_DEFINITION}} en une phrase : quoi, à quel grain, avec quels filtres.
2. Écris la mesure avec des variables nommées et uniquement les tables et colonnes de {{MODEL_SCHEMA}}.
3. Calcule à la main le résultat sur {{SAMPLE_ROWS}} : total, une ligne, un cas vide.
4. Signale toute hypothèse sur les relations ou le grain.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Définition, code DAX commenté, tableau de 3 tests (contexte, attendu, raison), hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Definition, commented DAX code, table of 3 tests (context, expected, reason), assumptions.

**FR.** Définition, code DAX commenté, tableau de 3 tests (contexte, attendu, raison), hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Margin rate" on Sales: `Margin % = DIVIDE(SUM(Sales[net_amount]) - SUM(Sales[cost_amount]), SUM(Sales[net_amount]))`. Test: sales 200, cost 150, expected 25%.

**FR.** « Taux de marge » sur Sales : `Margin % = DIVIDE(SUM(Sales[net_amount]) - SUM(Sales[cost_amount]), SUM(Sales[net_amount]))`. Test : ventes 200, coût 150, attendu 25 %.

## VALIDATION · VALIDATION

**EN.** Put the measure in a matrix and compare all three tests, total included.

**FR.** Placez la mesure dans une matrice et comparez les trois tests, total compris.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Giving column names without their relationships.
- Approving the measure on one row and forgetting the total.

**FR**

- Donner les noms de colonnes sans leurs relations.
- Valider la mesure sur une ligne et oublier le total.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write down the expected result before reading the AI's answer. Otherwise you will believe the first plausible number.
>
> **FR.** Écrivez le résultat attendu avant de lire la réponse de l'IA. Sinon, vous croirez le premier nombre plausible.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX
- [GR-PBI-001](../../03-Power-BI/prompts/GR-PBI-001.md) · Design a star schema from raw tables · Concevoir un modèle en étoile à partir de tables brutes
- [GR-AGT-001](../../16-AI-Agents/prompts/GR-AGT-001.md) · Power BI analyst agent · Agent analyste Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
