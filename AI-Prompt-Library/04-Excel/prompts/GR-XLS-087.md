# GR-XLS-087 · Prepare an Excel report for printing

### Préparer l'impression d'un état Excel

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-087)

| Field | Value |
|---|---|
| **ID** | GR-XLS-087 |
| **CATEGORY** | Excel · Reporting and Copilot |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Get a clean printout with repeated headers and balanced pages.

**FR.** Obtenir une impression propre, avec titres répétés et pages équilibrées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_LAYOUT}}` | Report layout | Disposition du rapport | Title, 4 cards, 2 charts, 1 table · Titre, 4 cartes, 2 graphiques, 1 tableau |
| `{{PRINT_FORMAT}}` | Print format | Format d'impression | A4 landscape, one page wide · A4 paysage, une page de large |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a clean printout with repeated headers and balanced pages.

# Data supplied
- Report layout: {{REPORT_LAYOUT}}
- Print format: {{PRINT_FORMAT}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Set area, orientation and scale for {{PRINT_FORMAT}}.
2. Repeat title rows and place page breaks at logical points.
3. Compose header and footer: source, date, page.
4. Check black-and-white legibility.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ordered settings list, header content, final check.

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
Obtenir une impression propre, avec titres répétés et pages équilibrées.

# Données fournies
- Disposition du rapport : {{REPORT_LAYOUT}}
- Format d'impression : {{PRINT_FORMAT}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis zone, orientation et échelle pour {{PRINT_FORMAT}}.
2. Répète les lignes de titre et place les sauts de page aux ruptures.
3. Compose en-tête et pied : source, date, page.
4. Vérifie lisibilité en noir et blanc.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Liste de réglages dans l'ordre, contenu des en-têtes, contrôle final.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ordered settings list, header content, final check.

**FR.** Liste de réglages dans l'ordre, contenu des en-têtes, contrôle final.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Fit to 1 page wide and "automatic" tall: 40 rows are no longer shrunk to 38%.

**FR.** Ajuster à 1 page en largeur et « automatique » en hauteur : 40 lignes ne sont plus réduites à 38 %.

## VALIDATION · VALIDATION

**EN.** Actual text size on paper above 8 points.

**FR.** Taille de texte réelle sur papier supérieure à 8 points.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forcing everything onto one page.
- Printing calculation columns.

**FR**

- Forcer tout sur une page.
- Imprimer les colonnes de calcul.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Print the data date, not only the print date.
>
> **FR.** Mettez la date des données, pas seulement la date d'impression.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-020](../../20-Data-Visualization/prompts/GR-VIZ-020.md) · Prepare a report for print and PDF · Préparer un rapport pour l'impression et le PDF
- [GR-PQ-011](../../05-Power-Query/prompts/GR-PQ-011.md) · Unpivot a cross-tab with two header rows · Dépivoter un tableau croisé à double en-tête
- [GR-XPB-004](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-004.md) · Turn a monthly Excel report into a Power BI report · Faire d'un reporting mensuel Excel un rapport Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
