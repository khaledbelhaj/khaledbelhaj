# GR-PQ-009 · Restore query folding

### Rétablir le Query Folding

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-009)

| Field | Value |
|---|---|
| **ID** | GR-PQ-009 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Have the source run the transformations instead of the desktop or gateway.

**FR.** Faire exécuter les transformations par la source au lieu du poste ou de la passerelle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{M_QUERY}}` | M query | Requête M | let Source = Csv.Document(...) in Source · let Source = Csv.Document(...) in Source |
| `{{SOURCE_TYPE}}` | Source type | Type de source | SharePoint folder of Excel files · Dossier SharePoint de fichiers Excel |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Have the source run the transformations instead of the desktop or gateway.

# Data supplied
- M query: {{M_QUERY}}
- Source type: {{SOURCE_TYPE}}
- Data volume: {{DATA_VOLUME}}

# Method
1. Review {{M_QUERY}} and mark each step: foldable, probably foldable, blocking.
2. Reorder: filters and column choice first, blocking steps last.
3. Rewrite the query.
4. Explain how to verify for {{SOURCE_TYPE}}.

# Rules
- State that folding depends on connector and version: it is a hypothesis to verify.
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of step, status, reason; reordered code; check method.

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
Faire exécuter les transformations par la source au lieu du poste ou de la passerelle.

# Données fournies
- Requête M : {{M_QUERY}}
- Type de source : {{SOURCE_TYPE}}
- Volume de données : {{DATA_VOLUME}}

# Méthode
1. Examine {{M_QUERY}} et marque chaque étape : repliable, probablement repliable, bloquante.
2. Réordonne : filtres et choix de colonnes d'abord, étapes bloquantes à la fin.
3. Réécris la requête.
4. Indique comment vérifier selon {{SOURCE_TYPE}}.

# Règles
- Précise que le repli dépend du connecteur et de la version : c'est une hypothèse à vérifier.
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau étape, statut, raison ; code réordonné ; méthode de contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of step, status, reason; reordered code; check method.

**FR.** Tableau étape, statut, raison ; code réordonné ; méthode de contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** An index column added at step 2 can stop the source from running the date filter placed at step 5.

**FR.** Une colonne d'index ajoutée en étape 2 peut empêcher la source d'exécuter le filtre de date placé en étape 5.

## VALIDATION · VALIDATION

**EN.** Right-click the last step, "View Native Query", or use the folding indicators.

**FR.** Clic droit sur la dernière étape, « Afficher la requête native », ou les indicateurs de repli.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Looking for folding on an Excel or CSV file.
- Placing a Table.Buffer too early.

**FR**

- Chercher du repli sur un fichier Excel ou CSV.
- Placer un Table.Buffer trop tôt.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Move the date filter first. It is often the only fix you need.
>
> **FR.** Déplacez le filtre de date en premier. C'est souvent la seule correction nécessaire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-003](GR-PQ-003.md) · Isolate row errors without blocking refresh · Isoler les erreurs de ligne sans bloquer l'actualisation
- [GR-XLS-068](../../04-Excel/prompts/GR-XLS-068.md) · Diagnose a failing Excel query · Diagnostiquer une requête Excel qui échoue
- [GR-XLS-063](../../04-Excel/prompts/GR-XLS-063.md) · Replace a monthly copy-paste with Power Query · Remplacer un copier-coller mensuel par Power Query

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
