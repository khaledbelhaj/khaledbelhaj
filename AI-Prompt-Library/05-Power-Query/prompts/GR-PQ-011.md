# GR-PQ-011 · Unpivot a cross-tab with two header rows

### Dépivoter un tableau croisé à double en-tête

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-011)

| Field | Value |
|---|---|
| **ID** | GR-PQ-011 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Turn a table made for reading into a usable one.

**FR.** Transformer un tableau destiné à la lecture en table exploitable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{HEADER_STRUCTURE}}` | Header structure | Structure des en-têtes | Row 1: quarter, row 2: month · Ligne 1 : trimestre, ligne 2 : mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn a table made for reading into a usable one.

# Data supplied
- Sample rows: {{SAMPLE_ROWS}}
- Header structure: {{HEADER_STRUCTURE}}

# Method
1. Describe the header levels in {{HEADER_STRUCTURE}}.
2. Merge them into one key, then unpivot all other columns.
3. Split the key again and type the columns.
4. Check the total with {{SAMPLE_ROWS}}.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
M code and a five-row preview of the result.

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
Transformer un tableau destiné à la lecture en table exploitable.

# Données fournies
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Structure des en-têtes : {{HEADER_STRUCTURE}}

# Méthode
1. Décris les niveaux d'en-tête de {{HEADER_STRUCTURE}}.
2. Fusionne-les en une clé, puis dépivote toutes les autres colonnes.
3. Sépare à nouveau la clé et type les colonnes.
4. Contrôle le total avec {{SAMPLE_ROWS}}.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code M et aperçu de cinq lignes du résultat.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** M code and a five-row preview of the result.

**FR.** Code M et aperçu de cinq lignes du résultat.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Headers "January / Budget", "January / Actual": result with columns month, type, amount.

**FR.** En-têtes « Janvier / Budget », « Janvier / Réalisé » : résultat avec colonnes mois, type, montant.

## VALIDATION · VALIDATION

**EN.** Total before equals total after, blank cells included.

**FR.** Total avant égal total après, cellules vides comprises.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Unpivoting selected columns instead of "other columns": next month will be ignored.
- Keeping total columns.

**FR**

- Dépivoter les colonnes choisies plutôt que « les autres » : le mois suivant sera ignoré.
- Garder les colonnes de total.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Refuse to build a model on a cross-tab. Ten minutes of unpivoting save months of formulas.
>
> **FR.** Refusez de construire un modèle sur un tableau croisé. Dix minutes de dépivotage évitent des mois de formules.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-066](../../04-Excel/prompts/GR-XLS-066.md) · Turn a wide table into a usable one · Transformer un tableau large en table exploitable
- [GR-XLS-019](../../04-Excel/prompts/GR-XLS-019.md) · Detect cross-column inconsistencies · Détecter les incohérences entre colonnes
- [GR-XLS-087](../../04-Excel/prompts/GR-XLS-087.md) · Prepare an Excel report for printing · Préparer l'impression d'un état Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
