# GR-XLS-081 · Format a table for management

### Mettre en forme un tableau pour la direction

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-081)

| Field | Value |
|---|---|
| **ID** | GR-XLS-081 |
| **CATEGORY** | Excel · Reporting and Copilot |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Make a table readable by an executive in thirty seconds.

**FR.** Rendre un tableau lisible en trente secondes par un dirigeant.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make a table readable by an executive in thirty seconds.

# Data supplied
- Indicator values: {{KPI_VALUES}}
- Target audience: {{TARGET_AUDIENCE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Keep the rows that call for a decision.
2. Choose rounding, unit and order.
3. Suggest sober formatting: alignment, rules, one colour.
4. Write title and reading note.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Final table, number formats, title, note.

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
Rendre un tableau lisible en trente secondes par un dirigeant.

# Données fournies
- Valeurs des indicateurs : {{KPI_VALUES}}
- Public visé : {{TARGET_AUDIENCE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Garde les lignes qui appellent une décision.
2. Choisis arrondi, unité et ordre.
3. Propose une mise en forme sobre : alignement, filets, une couleur.
4. Écris titre et note de lecture.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau final, formats de nombre, titre, note.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Final table, number formats, title, note.

**FR.** Tableau final, formats de nombre, titre, note.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Thousands format: `#,##0," k";[Red]-#,##0," k"`: the comma before the quote divides by a thousand.

**FR.** Format milliers sur un poste français : `# ##0 "k"`. L'espace placée juste après le dernier 0 divise l'affichage par mille.

## VALIDATION · VALIDATION

**EN.** An outsider repeats the message after thirty seconds.

**FR.** Quelqu'un d'extérieur redit le message après trente secondes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing two decimals on millions.
- Drawing a border around every cell.

**FR**

- Afficher deux décimales sur des millions.
- Encadrer chaque cellule.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Right-align numbers and remove half the borders. The rest is detail.
>
> **FR.** Alignez les nombres à droite et retirez la moitié des bordures. Le reste est du détail.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-037](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-037.md) · Align formats between Excel and Power BI · Harmoniser les formats entre Excel et Power BI
- [GR-EXE-001](../../25-Executive-Management/prompts/GR-EXE-001.md) · Write a one-page executive summary · Rédiger une synthèse d'une page pour la direction
- [GR-VIZ-005](../../20-Data-Visualization/prompts/GR-VIZ-005.md) · Design an executive summary page · Dessiner une page de synthèse pour dirigeants

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
