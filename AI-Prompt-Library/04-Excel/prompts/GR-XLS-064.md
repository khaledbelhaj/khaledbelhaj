# GR-XLS-064 · Import a PDF into Excel and check it

### Importer un PDF dans Excel et le contrôler

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-064)

| Field | Value |
|---|---|
| **ID** | GR-XLS-064 |
| **CATEGORY** | Excel · Power Query in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Retrieve a PDF table and prove nothing was lost.

**FR.** Récupérer un tableau PDF et prouver que rien n'a été perdu.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PDF_DESCRIPTION}}` | PDF description | Description du PDF | 12 pages, one table per page · 12 pages, un tableau par page |
| `{{PRINTED_TOTALS}}` | Printed totals | Totaux imprimés | Page 3 total: 48,210.50 · Total page 3 : 48 210,50 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Retrieve a PDF table and prove nothing was lost.

# Data supplied
- PDF description: {{PDF_DESCRIPTION}}
- Printed totals: {{PRINTED_TOTALS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Give the import path and the Excel versions concerned.
2. Explain how to choose the right table among those detected in {{PDF_DESCRIPTION}}.
3. Plan the usual clean-ups: repeated headers, split amounts.
4. Compare with {{PRINTED_TOTALS}}.

# Rules
- The PDF connector does not exist in Excel 2016 or 2019: suggest Word or asking for the source file.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Steps, clean-ups, control table.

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
Récupérer un tableau PDF et prouver que rien n'a été perdu.

# Données fournies
- Description du PDF : {{PDF_DESCRIPTION}}
- Totaux imprimés : {{PRINTED_TOTALS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Donne le chemin d'import et les versions d'Excel concernées.
2. Explique comment choisir le bon tableau parmi ceux détectés dans {{PDF_DESCRIPTION}}.
3. Prévois les nettoyages usuels : en-têtes répétés, montants coupés.
4. Compare aux {{PRINTED_TOTALS}}.

# Règles
- Le connecteur PDF n'existe pas dans Excel 2016 ni 2019 : propose Word ou une demande du fichier source.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étapes, nettoyages, tableau de contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Steps, clean-ups, control table.

**FR.** Étapes, nettoyages, tableau de contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Printed total 42,310, imported 41,980: a 330 row was left at the bottom of page 2.

**FR.** Total imprimé 42 310, importé 41 980 : une ligne de 330 est restée en bas de la page 2.

## VALIDATION · VALIDATION

**EN.** Row count and total identical to the PDF.

**FR.** Nombre de lignes et total identiques au PDF.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Pasting from a scanned PDF.
- Giving a consumer AI a statement containing names.

**FR**

- Coller depuis un PDF scanné.
- Confier à une IA grand public un relevé contenant des noms.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Check page breaks: that is where rows vanish.
>
> **FR.** Contrôlez les sauts de page : c'est là que les lignes disparaissent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-005](../../05-Power-Query/prompts/GR-PQ-005.md) · Extract PDF tables and verify the import · Extraire des tableaux d'un PDF et vérifier la reprise
- [GR-XPB-018](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-018.md) · Turn a Power Pivot model into a Power BI model · Transformer un modèle Power Pivot en modèle Power BI
- [GR-VIZ-020](../../20-Data-Visualization/prompts/GR-VIZ-020.md) · Prepare a report for print and PDF · Préparer un rapport pour l'impression et le PDF

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
