# GR-PQ-001 · Clean an imported table step by step

### Nettoyer une table importée étape par étape

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-001)

| Field | Value |
|---|---|
| **ID** | GR-PQ-001 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Turn a raw export into a typed table with readable steps.

**FR.** Transformer un export brut en table typée, avec des étapes relisibles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{TARGET_SCHEMA}}` | Target schema | Schéma cible | Date, Customer, Amount · Date, Client, Montant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn a raw export into a typed table with readable steps.

# Data supplied
- Sample rows: {{SAMPLE_ROWS}}
- Target schema: {{TARGET_SCHEMA}}

# Method
1. List the defects visible in {{SAMPLE_ROWS}}: spaces, case, types, total rows.
2. Suggest the order of steps, filters first.
3. Write the full M code with meaningful step names to reach {{TARGET_SCHEMA}}.
4. Add a row-count check step.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of defect, step, reason; then M code to paste in the advanced editor.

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
Transformer un export brut en table typée, avec des étapes relisibles.

# Données fournies
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Schéma cible : {{TARGET_SCHEMA}}

# Méthode
1. Liste les défauts visibles dans {{SAMPLE_ROWS}} : espaces, casse, types, lignes de total.
2. Propose l'ordre des étapes, filtres en premier.
3. Écris le code M complet avec des noms d'étapes parlants pour atteindre {{TARGET_SCHEMA}}.
4. Ajoute une étape de contrôle du nombre de lignes.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau défaut, étape, raison ; puis code M à coller dans l'éditeur avancé.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of defect, step, reason; then M code to paste in the advanced editor.

**FR.** Tableau défaut, étape, raison ; puis code M à coller dans l'éditeur avancé.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Table.TransformColumns(Source, {{"city", each Text.Proper(Text.Trim(_)), type text}})` turns "TUNIS" and "tunis" into "Tunis".

**FR.** `Table.TransformColumns(Source, {{"city", each Text.Proper(Text.Trim(_)), type text}})` ramène « TUNIS » et « tunis » à « Tunis ».

## VALIDATION · VALIDATION

**EN.** Compare row count and one column total before and after.

**FR.** Comparez le nombre de lignes et la somme d'une colonne avant et après.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Typing columns before removing total rows.
- Keeping the automatic "Changed Type" on columns that will change.

**FR**

- Typer les colonnes avant de retirer les lignes de total.
- Garder « Type modifié » automatique sur des colonnes appelées à changer.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Rename every step with a verb. You will thank yourself in six months.
>
> **FR.** Renommez chaque étape avec un verbe. Vous vous remercierez dans six mois.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-017](../../04-Excel/prompts/GR-XLS-017.md) · Clean a file before analysis · Nettoyer un fichier avant analyse
- [GR-PQ-006](GR-PQ-006.md) · Write a documented custom M function · Écrire une fonction M personnalisée et documentée
- [GR-XLS-063](../../04-Excel/prompts/GR-XLS-063.md) · Replace a monthly copy-paste with Power Query · Remplacer un copier-coller mensuel par Power Query

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
