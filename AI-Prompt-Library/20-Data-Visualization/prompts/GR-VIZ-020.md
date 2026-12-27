# GR-VIZ-020 · Prepare a report for print and PDF

### Préparer un rapport pour l'impression et le PDF

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-020)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-020 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Produce a readable printed version of a report designed for screen.

**FR.** Produire une version imprimée lisible d'un rapport conçu pour l'écran.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PAGE_LIST}}` | Page list | Liste des pages | Summary, Customers, Products · Synthèse, Clients, Produits |
| `{{PRINT_FORMAT}}` | Print format | Format d'impression | A4 landscape, one page wide · A4 paysage, une page de large |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a readable printed version of a report designed for screen.

# Data supplied
- Page list: {{PAGE_LIST}}
- Print format: {{PRINT_FORMAT}}

# Method
1. Find in {{PAGE_LIST}} what disappears in print: tooltips, scrolling, slicers.
2. Decide between PDF export and a paginated report.
3. Adapt the layout to {{PRINT_FORMAT}}.
4. Add applied filters, date and page number.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of item, problem, solution; reasoned choice.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Produire une version imprimée lisible d'un rapport conçu pour l'écran.

# Données fournies
- Liste des pages : {{PAGE_LIST}}
- Format d'impression : {{PRINT_FORMAT}}

# Méthode
1. Repère dans {{PAGE_LIST}} ce qui disparaît à l'impression : infobulles, défilement, segments.
2. Décide entre export PDF et rapport paginé.
3. Adapte la mise en page à {{PRINT_FORMAT}}.
4. Ajoute filtres appliqués, date et numéro de page.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau élément, problème, solution ; choix argumenté.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of item, problem, solution; reasoned choice.

**FR.** Tableau élément, problème, solution ; choix argumenté.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A 300-row scrolling table: only a paginated report prints everything.

**FR.** Tableau de 300 lignes avec défilement : seul un rapport paginé imprimera tout.

## VALIDATION · VALIDATION

**EN.** Print a real page and read it standing up.

**FR.** Imprimez une vraie page et lisez-la debout.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Printing a dark background.
- Forgetting to state active filters.

**FR**

- Imprimer un fond sombre.
- Oublier d'indiquer les filtres actifs.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask why it is printed. The answer is often "to sign it": plan the box.
>
> **FR.** Demandez pourquoi on imprime. La réponse est souvent « pour signer » : prévoyez la case.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-064](../../04-Excel/prompts/GR-XLS-064.md) · Import a PDF into Excel and check it · Importer un PDF dans Excel et le contrôler
- [GR-PQ-005](../../05-Power-Query/prompts/GR-PQ-005.md) · Extract PDF tables and verify the import · Extraire des tableaux d'un PDF et vérifier la reprise
- [GR-XLS-087](../../04-Excel/prompts/GR-XLS-087.md) · Prepare an Excel report for printing · Préparer l'impression d'un état Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
