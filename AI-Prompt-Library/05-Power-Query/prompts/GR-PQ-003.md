# GR-PQ-003 · Isolate row errors without blocking refresh

### Isoler les erreurs de ligne sans bloquer l'actualisation

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-003)

| Field | Value |
|---|---|
| **ID** | GR-PQ-003 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Load valid rows and keep failing rows visible and explained.

**FR.** Charger les lignes valides et garder les lignes en erreur visibles et expliquées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{M_QUERY}}` | M query | Requête M | let Source = Csv.Document(...) in Source · let Source = Csv.Document(...) in Source |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Load valid rows and keep failing rows visible and explained.

# Data supplied
- M query: {{M_QUERY}}
- Error message: {{ERROR_MESSAGE}}

# Method
1. Locate the step in {{M_QUERY}} that creates {{ERROR_MESSAGE}}.
2. Separate source, step and cell errors.
3. Write a clean query and an errors query with reason and original value.
4. Say when refresh should fail instead.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagnosis, two M queries, stop rule.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste Power Query qui écrit un code M clair et robuste.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Charger les lignes valides et garder les lignes en erreur visibles et expliquées.

# Données fournies
- Requête M : {{M_QUERY}}
- Message d'erreur : {{ERROR_MESSAGE}}

# Méthode
1. Situe dans {{M_QUERY}} l'étape qui crée l'erreur {{ERROR_MESSAGE}}.
2. Distingue erreur de source, d'étape et de cellule.
3. Écris une requête saine et une requête d'erreurs avec raison et valeur d'origine.
4. Dis quand l'actualisation doit au contraire échouer.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Diagnostic, deux requêtes M, règle d'arrêt.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagnosis, two M queries, stop rule.

**FR.** Diagnostic, deux requêtes M, règle d'arrêt.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Table.AddColumn(Typed, "Check", each try Number.From([credit_limit], "fr-FR"))` returns a record with `HasError` and `Error[Message]`.

**FR.** `Table.AddColumn(Typed, "Check", each try Number.From([credit_limit], "fr-FR"))` donne un enregistrement avec `HasError` et `Error[Message]`.

## VALIDATION · VALIDATION

**EN.** Valid rows plus error rows equal source rows.

**FR.** Lignes valides plus lignes en erreur égalent les lignes de la source.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Replacing every error with 0.
- Removing error rows without counting them.

**FR**

- Remplacer toute erreur par 0.
- Supprimer les lignes en erreur sans les compter.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An invented zero is more dangerous than a failed refresh.
>
> **FR.** Un zéro inventé est plus dangereux qu'une actualisation qui échoue.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-068](../../04-Excel/prompts/GR-XLS-068.md) · Diagnose a failing Excel query · Diagnostiquer une requête Excel qui échoue
- [GR-PQ-009](GR-PQ-009.md) · Restore query folding · Rétablir le Query Folding
- [GR-PAU-006](../../18-Power-Automate/prompts/GR-PAU-006.md) · Handle a flow's errors and retries · Gérer les erreurs et reprises d'un flux

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
