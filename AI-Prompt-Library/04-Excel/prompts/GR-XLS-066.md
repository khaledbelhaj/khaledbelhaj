# GR-XLS-066 · Turn a wide table into a usable one

### Transformer un tableau large en table exploitable

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-066)

| Field | Value |
|---|---|
| **ID** | GR-XLS-066 |
| **CATEGORY** | Excel · Power Query in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Unpivot months in columns to allow analysis.

**FR.** Dépivoter des mois en colonnes pour permettre l'analyse.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Unpivot months in columns to allow analysis.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Find identity columns and columns to unpivot in {{TABLE_STRUCTURE}}.
2. Give the steps and the M code.
3. Convert headers into real dates.
4. Show two analyses that were impossible before.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Steps, code, before and after preview.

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
Dépivoter des mois en colonnes pour permettre l'analyse.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Repère colonnes d'identité et colonnes à dépivoter dans {{TABLE_STRUCTURE}}.
2. Donne les étapes et le code M.
3. Convertis les en-têtes en vraies dates.
4. Montre deux analyses impossibles avant.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étapes, code, aperçu avant et après.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Steps, code, before and after preview.

**FR.** Étapes, code, aperçu avant et après.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 48 rows × 12 months become 576 rows: cost centre, account, month, amount.

**FR.** 48 lignes × 12 mois deviennent 576 lignes : centre, compte, mois, montant.

## VALIDATION · VALIDATION

**EN.** Same grand total.

**FR.** Total général identique.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping the "Total" column.
- Losing blank cells without noticing: unpivoting removes them.

**FR**

- Garder la colonne « Total ».
- Perdre les cellules vides sans le savoir : le dépivotage les retire.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The wide table is a report. The long table is data. Store the second.
>
> **FR.** Le tableau large est un rapport. La table longue est une donnée. Stockez la seconde.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-011](../../05-Power-Query/prompts/GR-PQ-011.md) · Unpivot a cross-tab with two header rows · Dépivoter un tableau croisé à double en-tête
- [GR-XLS-023](GR-XLS-023.md) · Profile an unknown table in five minutes · Profiler un tableau inconnu en cinq minutes
- [GR-GEN-009](../../01-General-AI/prompts/GR-GEN-009.md) · Write a usable procedure · Rédiger une procédure applicable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
