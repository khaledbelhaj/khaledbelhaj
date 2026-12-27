# GR-PQ-016 · Set up incremental refresh

### Mettre en place une actualisation incrémentielle

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-016)

| Field | Value |
|---|---|
| **ID** | GR-PQ-016 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Reload recent data only and keep history stable.

**FR.** Ne recharger que les données récentes et garder l'historique stable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{M_QUERY}}` | M query | Requête M | let Source = Csv.Document(...) in Source · let Source = Csv.Document(...) in Source |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{LATE_CHANGES_RULE}}` | Late change rule | Règle des modifications tardives | A sale can change for 10 days · Une vente peut changer pendant 10 jours |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Reload recent data only and keep history stable.

# Data supplied
- M query: {{M_QUERY}}
- Data volume: {{DATA_VOLUME}}
- Late change rule: {{LATE_CHANGES_RULE}}

# Method
1. Check that {{M_QUERY}} folds the date filter to the source.
2. Add RangeStart and RangeEnd as date/time, with only one bound included.
3. Suggest archive and refresh periods from {{LATE_CHANGES_RULE}} and {{DATA_VOLUME}}.
4. Describe the first refresh and the test.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Filter code, policy settings, test plan.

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
Ne recharger que les données récentes et garder l'historique stable.

# Données fournies
- Requête M : {{M_QUERY}}
- Volume de données : {{DATA_VOLUME}}
- Règle des modifications tardives : {{LATE_CHANGES_RULE}}

# Méthode
1. Vérifie que {{M_QUERY}} replie le filtre de date vers la source.
2. Ajoute RangeStart et RangeEnd en type date/heure, avec une seule borne incluse.
3. Propose périodes d'archivage et de rafraîchissement selon {{LATE_CHANGES_RULE}} et {{DATA_VOLUME}}.
4. Décris la première actualisation et le test.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code du filtre, réglage de la stratégie, plan de test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Filter code, policy settings, test plan.

**FR.** Code du filtre, réglage de la stratégie, plan de test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Table.SelectRows(Source, each [order_date] >= RangeStart and [order_date] < RangeEnd)`: the `<` avoids counting midnight twice.

**FR.** `Table.SelectRows(Source, each [order_date] >= RangeStart and [order_date] < RangeEnd)` : le `<` évite de compter deux fois minuit.

## VALIDATION · VALIDATION

**EN.** Compare monthly totals between source and model after two refreshes.

**FR.** Comparez les totaux par mois entre source et modèle après deux actualisations.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using `<=` on both sides.
- Forgetting entries changed after closing.

**FR**

- Mettre `<=` des deux côtés.
- Oublier les écritures modifiées après clôture.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask how late a row can change. That answer is your refresh window.
>
> **FR.** Demandez jusqu'à quand une ligne peut changer. La fenêtre de rafraîchissement, c'est cette réponse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-033](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-033.md) · Test the refresh of an online Excel file · Tester l'actualisation d'un fichier Excel en ligne
- [GR-PBI-020](../../03-Power-BI/prompts/GR-PBI-020.md) · Diagnose a refresh failure · Diagnostiquer un échec d'actualisation
- [GR-PAU-007](../../18-Power-Automate/prompts/GR-PAU-007.md) · Speed up a slow flow · Accélérer un flux trop lent

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
