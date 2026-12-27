# GR-PQ-005 · Extract PDF tables and verify the import

### Extraire des tableaux d'un PDF et vérifier la reprise

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-005)

| Field | Value |
|---|---|
| **ID** | GR-PQ-005 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Retrieve a table spread over several pages and prove that no row is missing.

**FR.** Récupérer un tableau sur plusieurs pages et prouver qu'aucune ligne ne manque.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PDF_DESCRIPTION}}` | PDF description | Description du PDF | 12 pages, one table per page · 12 pages, un tableau par page |
| `{{TARGET_SCHEMA}}` | Target schema | Schéma cible | Date, Customer, Amount · Date, Client, Montant |
| `{{PRINTED_TOTALS}}` | Printed totals | Totaux imprimés | Page 3 total: 48,210.50 · Total page 3 : 48 210,50 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Retrieve a table spread over several pages and prove that no row is missing.

# Data supplied
- PDF description: {{PDF_DESCRIPTION}}
- Target schema: {{TARGET_SCHEMA}}
- Printed totals: {{PRINTED_TOTALS}}

# Method
1. Explain how to choose between detected tables and pages for {{PDF_DESCRIPTION}}.
2. Write M code that stacks pages and removes repeated headers and subtotals.
3. Shape columns to {{TARGET_SCHEMA}}.
4. Compare the resulting sum with {{PRINTED_TOTALS}}.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
M code, control table of printed total, extracted total, gap.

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
Récupérer un tableau sur plusieurs pages et prouver qu'aucune ligne ne manque.

# Données fournies
- Description du PDF : {{PDF_DESCRIPTION}}
- Schéma cible : {{TARGET_SCHEMA}}
- Totaux imprimés : {{PRINTED_TOTALS}}

# Méthode
1. Explique comment choisir entre tables et pages détectées pour {{PDF_DESCRIPTION}}.
2. Écris le code M qui assemble les pages et retire en-têtes répétés et sous-totaux.
3. Mets les colonnes au format {{TARGET_SCHEMA}}.
4. Compare la somme obtenue à {{PRINTED_TOTALS}}.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code M, tableau de contrôle total imprimé, total extrait, écart.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** M code, control table of printed total, extracted total, gap.

**FR.** Code M, tableau de contrôle total imprimé, total extrait, écart.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Pdf.Tables(File.Contents(Path), [Implementation = "1.3"])`; printed total 18,420, extracted 18,420, gap 0.

**FR.** `Pdf.Tables(File.Contents(Path), [Implementation = "1.3"])` ; total imprimé 18 420, extrait 18 420, écart 0.

## VALIDATION · VALIDATION

**EN.** Check the first and last row of every page.

**FR.** Pointez la première et la dernière ligne de chaque page.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Trying to extract from a scanned PDF without text.
- Trusting the row count without checking the total.

**FR**

- Tenter l'extraction sur un PDF scanné sans texte.
- Se fier au nombre de lignes sans vérifier le total.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask for the source file first. The PDF is often an export of a spreadsheet that still exists.
>
> **FR.** Demandez d'abord le fichier source. Le PDF est souvent l'export d'un Excel qui existe encore.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-064](../../04-Excel/prompts/GR-XLS-064.md) · Import a PDF into Excel and check it · Importer un PDF dans Excel et le contrôler
- [GR-VIZ-020](../../20-Data-Visualization/prompts/GR-VIZ-020.md) · Prepare a report for print and PDF · Préparer un rapport pour l'impression et le PDF
- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
