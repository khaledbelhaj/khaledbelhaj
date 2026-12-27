# GR-XLS-036 · Compute a fixed asset depreciation plan

### Calculer un plan d'amortissement des immobilisations

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-036)

| Field | Value |
|---|---|
| **ID** | GR-XLS-036 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Generate yearly charges per asset, pro rata included.

**FR.** Générer les dotations par bien et par exercice, prorata compris.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ASSET_LIST}}` | Fixed asset list | Liste des immobilisations | asset;date;value;life · bien;date;valeur;durée |
| `{{DEPRECIATION_RULES}}` | Depreciation rules | Règles d'amortissement | Straight line, 5 years, daily pro rata · Linéaire, 5 ans, prorata en jours |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Generate yearly charges per asset, pro rata included.

# Data supplied
- Fixed asset list: {{ASSET_LIST}}
- Depreciation rules: {{DEPRECIATION_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check dates, values and lives in {{ASSET_LIST}}.
2. Write the charge formula from {{DEPRECIATION_RULES}}, first year pro rata.
3. Handle mid-year disposal and residual value.
4. Summarise by category.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formula, assets × years table, summary, checks.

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
Générer les dotations par bien et par exercice, prorata compris.

# Données fournies
- Liste des immobilisations : {{ASSET_LIST}}
- Règles d'amortissement : {{DEPRECIATION_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie dans {{ASSET_LIST}} dates, valeurs et durées.
2. Écris la formule de dotation selon {{DEPRECIATION_RULES}}, première année au prorata.
3. Gère cession en cours d'année et valeur résiduelle.
4. Synthétise par catégorie.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule, tableau biens × années, synthèse, contrôles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formula, assets × years table, summary, checks.

**FR.** Formule, tableau biens × années, synthèse, contrôles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Equipment 12,000, 5 years, in service on 1 July: 1,200 in year one, then 2,400 a year, 1,200 in year six.

**FR.** Matériel 12 000, 5 ans, mis en service le 1er juillet : 1 200 la première année, puis 2 400 par an, 1 200 la sixième.

## VALIDATION · VALIDATION

**EN.** Total charges + residual value = original value.

**FR.** Cumul des dotations + valeur résiduelle = valeur d'origine.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting the last-year fraction.
- Applying a tax life without checking the local rule.

**FR**

- Oublier la fraction de la dernière année.
- Appliquer une durée fiscale sans vérifier la règle locale.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| MIN | MIN | Excel 2016 or earlier | Available · Disponible |
| MAX | MAX | Excel 2016 or earlier | Available · Disponible |
| YEARFRAC | FRACTION.ANNEE | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start from the in-service date, not the invoice date.
>
> **FR.** Partez de la date de mise en service, pas de la date de facture.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-018](../../09-Finance-Accounting/prompts/GR-FIN-018.md) · Check the fixed asset register · Contrôler le registre des immobilisations
- [GR-FIN-006](../../09-Finance-Accounting/prompts/GR-FIN-006.md) · Prepare accrual and prepayment entries · Préparer les écritures de régularisation
- [GR-PQ-010](../../05-Power-Query/prompts/GR-PQ-010.md) · Generate a full dynamic calendar · Générer un calendrier dynamique complet

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
