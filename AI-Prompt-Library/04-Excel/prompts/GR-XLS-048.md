# GR-XLS-048 · Compute and interpret financial ratios

### Calculer des ratios financiers et les interpréter

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-048)

| Field | Value |
|---|---|
| **ID** | GR-XLS-048 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Produce a small set of ratios with a careful reading.

**FR.** Produire un jeu réduit de ratios avec une lecture prudente.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{SECTOR}}` | Sector | Secteur | Retail · Distribution |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a small set of ratios with a careful reading.

# Data supplied
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Sector: {{SECTOR}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Choose eight useful ratios: profitability, liquidity, debt, turnover.
2. Write formulas from {{FINANCIAL_STATEMENTS}}.
3. Compare both years before any comparison with {{SECTOR}}.
4. Link the ratios in three sentences.

# Rules
- Do not invent any sector average: ask for a source.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of ratio, formula, last year, this year, reading; summary.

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
Produire un jeu réduit de ratios avec une lecture prudente.

# Données fournies
- États financiers : {{FINANCIAL_STATEMENTS}}
- Secteur : {{SECTOR}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Choisis huit ratios utiles : rentabilité, liquidité, endettement, rotation.
2. Écris leurs formules à partir de {{FINANCIAL_STATEMENTS}}.
3. Compare les deux années avant toute comparaison au {{SECTOR}}.
4. Relie les ratios entre eux en trois phrases.

# Règles
- N'invente aucune moyenne sectorielle : demande une source.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau ratio, formule, N-1, N, lecture ; synthèse.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of ratio, formula, last year, this year, reading; summary.

**FR.** Tableau ratio, formule, N-1, N, lecture ; synthèse.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Current ratio: (298+371+39+46)/(402+156) = 1.35, against 1.48. Stock and receivables grow, cash falls.

**FR.** Liquidité générale : (298+371+39+46)/(402+156) = 1,35, contre 1,48. Stock et créances gonflent, la caisse baisse.

## VALIDATION · VALIDATION

**EN.** Recompute two ratios with a calculator.

**FR.** Recalculez deux ratios à la calculatrice.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading one ratio in isolation.
- Comparing a closing balance with an annual average.

**FR**

- Lire un ratio isolé.
- Comparer un stock de clôture à une moyenne annuelle.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| IFERROR | SIERREUR | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A ratio asks a question. It never gives the answer by itself.
>
> **FR.** Un ratio pose une question. Il ne donne jamais la réponse tout seul.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-006](../../16-AI-Agents/prompts/GR-AGT-006.md) · Financial analyst agent · Agent analyste financier
- [GR-FIN-019](../../09-Finance-Accounting/prompts/GR-FIN-019.md) · Produce a monthly financial report · Produire un rapport financier mensuel
- [GR-FIN-022](../../09-Finance-Accounting/prompts/GR-FIN-022.md) · Explain a financial statement to a non-financial person · Expliquer un état financier à un non-financier

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
