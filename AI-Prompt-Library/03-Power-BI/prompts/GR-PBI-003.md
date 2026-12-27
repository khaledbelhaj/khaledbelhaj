# GR-PBI-003 · Reduce expensive cardinalities

### Réduire les cardinalités coûteuses

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-003)

| Field | Value |
|---|---|
| **ID** | GR-PBI-003 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Identify the columns that weigh the model down and decide their fate.

**FR.** Identifier les colonnes qui alourdissent le modèle et décider de leur sort.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COLUMN_STATS}}` | Column statistics | Statistiques des colonnes | OrderDateTime: 2.1M values, 38% of model · OrderDateTime : 2,1 M de valeurs, 38 % du modèle |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Identify the columns that weigh the model down and decide their fate.

# Data supplied
- Column statistics: {{COLUMN_STATS}}
- Business questions: {{BUSINESS_QUESTIONS}}

# Method
1. Rank the columns in {{COLUMN_STATS}} by size and distinct values.
2. For each, ask whether {{BUSINESS_QUESTIONS}} needs it.
3. Suggest remove, round, split date and time, or move.
4. State what the user would lose.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of column, size, decision, loss for the user.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant Power BI senior, attentif au modèle avant les visuels.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Identifier les colonnes qui alourdissent le modèle et décider de leur sort.

# Données fournies
- Statistiques des colonnes : {{COLUMN_STATS}}
- Questions métier : {{BUSINESS_QUESTIONS}}

# Méthode
1. Classe les colonnes de {{COLUMN_STATS}} par poids et nombre de valeurs distinctes.
2. Pour chacune, demande si {{BUSINESS_QUESTIONS}} en a besoin.
3. Propose supprimer, arrondir, séparer date et heure, ou déplacer.
4. Indique ce que l'utilisateur perdrait.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau colonne, poids, décision, perte pour l'utilisateur.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of column, size, decision, loss for the user.

**FR.** Tableau colonne, poids, décision, perte pour l'utilisateur.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Timestamp to the second: split into date and rounded time, it drops from millions of values to a few thousand.

**FR.** Horodatage à la seconde : séparé en date et heure arrondie, il passe de millions de valeurs à quelques milliers.

## VALIDATION · VALIDATION

**EN.** Measure the size with VertiPaq Analyzer before and after.

**FR.** Mesurez la taille avec VertiPaq Analyzer avant et après.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Removing a column used by security.
- Announcing a gain before measuring it.

**FR**

- Supprimer une colonne utilisée par la sécurité.
- Annoncer un gain avant de le mesurer.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the technical id column that nobody displays.
>
> **FR.** Commencez par la colonne d'identifiant technique que personne n'affiche.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-017](GR-PBI-017.md) · Shrink a model · Réduire la taille d'un modèle
- [GR-SQL-005](../../07-SQL/prompts/GR-SQL-005.md) · Optimise a query from its plan · Optimiser une requête à partir de son plan
- [GR-PQ-007](../../05-Power-Query/prompts/GR-PQ-007.md) · Decide what to do with null values · Décider du sort des valeurs nulles

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
