# GR-XLS-068 · Diagnose a failing Excel query

### Diagnostiquer une requête Excel qui échoue

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-068)

| Field | Value |
|---|---|
| **ID** | GR-XLS-068 |
| **CATEGORY** | Excel · Power Query in Excel |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Find why a Power Query refresh fails in a workbook.

**FR.** Retrouver la cause d'une actualisation Power Query en échec dans un classeur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
| `{{M_QUERY}}` | M query | Requête M | let Source = Csv.Document(...) in Source · let Source = Csv.Document(...) in Source |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find why a Power Query refresh fails in a workbook.

# Data supplied
- Error message: {{ERROR_MESSAGE}}
- M query: {{M_QUERY}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Classify {{ERROR_MESSAGE}}: path, missing column, type, privacy, source open.
2. Find the step of {{M_QUERY}} involved.
3. Give the fix and a tolerant version.
4. Explain how to stop it coming back.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Cause, step, corrected code, prevention.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Retrouver la cause d'une actualisation Power Query en échec dans un classeur.

# Données fournies
- Message d'erreur : {{ERROR_MESSAGE}}
- Requête M : {{M_QUERY}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Classe {{ERROR_MESSAGE}} : chemin, colonne absente, type, confidentialité, source ouverte.
2. Repère l'étape de {{M_QUERY}} concernée.
3. Donne la correction et sa version tolérante.
4. Explique comment éviter le retour du problème.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cause, étape, code corrigé, prévention.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Cause, step, corrected code, prevention.

**FR.** Cause, étape, code corrigé, prévention.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "The column 'Amount' of the table wasn't found": the header became "Amount TND". `Table.RenameColumns(..., MissingField.Ignore)` avoids the failure but hides a real change.

**FR.** « Colonne 'Montant' introuvable » : l'en-tête est devenu « Montant TND ». `Table.RenameColumns(..., MissingField.Ignore)` évite l'échec, mais masque un vrai changement.

## VALIDATION · VALIDATION

**EN.** Three refreshes in a row, with the file closed and reopened.

**FR.** Trois actualisations de suite, fichier fermé puis rouvert.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Turning off all privacy settings without understanding.
- Rebuilding the query from scratch.

**FR**

- Désactiver toute la confidentialité sans comprendre.
- Recréer la requête de zéro.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Most often someone renamed a column or moved a folder. Start there.
>
> **FR.** Le plus souvent, quelqu'un a renommé une colonne ou déplacé un dossier. Commencez là.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-020](../../03-Power-BI/prompts/GR-PBI-020.md) · Diagnose a refresh failure · Diagnostiquer un échec d'actualisation
- [GR-PQ-003](../../05-Power-Query/prompts/GR-PQ-003.md) · Isolate row errors without blocking refresh · Isoler les erreurs de ligne sans bloquer l'actualisation
- [GR-XPB-001](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
