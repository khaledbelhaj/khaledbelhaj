# GR-XLS-042 · Check VAT on an invoice list

### Contrôler la TVA d'une liste de factures

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-042)

| Field | Value |
|---|---|
| **ID** | GR-XLS-042 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Spot wrong rates, rounding and inconsistent bases before filing.

**FR.** Repérer taux erronés, arrondis et bases incohérentes avant la déclaration.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{VAT_RATES}}` | Tax rates supplied | Taux de taxe fournis | 19% standard, 7% reduced · 19 % normal, 7 % réduit |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot wrong rates, rounding and inconsistent bases before filing.

# Data supplied
- Invoice lines: {{INVOICE_LINES}}
- Tax rates supplied: {{VAT_RATES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Recompute tax on {{INVOICE_LINES}} with {{VAT_RATES}}.
2. Separate rounding gaps from real errors.
3. Flag unknown rates and rows without a rate.
4. Summarise base, tax and gap by rate.

# Rules
- Tax rules change: ask the user to confirm the rates in force.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, table by rate, anomaly list.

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
Repérer taux erronés, arrondis et bases incohérentes avant la déclaration.

# Données fournies
- Lignes de factures : {{INVOICE_LINES}}
- Taux de taxe fournis : {{VAT_RATES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Recalcule la taxe de {{INVOICE_LINES}} avec {{VAT_RATES}}.
2. Sépare écart d'arrondi et véritable erreur.
3. Signale taux inconnus et lignes sans taux.
4. Résume base, taxe et écart par taux.

# Règles
- Les règles fiscales changent : demande à l'utilisateur de confirmer les taux en vigueur.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, tableau par taux, liste d'anomalies.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, table by rate, anomaly list.

**FR.** Formules, tableau par taux, liste d'anomalies.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Base 1,000, rate 19%, tax 180: gap of 10, so not rounding.

**FR.** Base 1 000, taux 19 %, taxe 180 : écart de 10, donc pas un arrondi.

## VALIDATION · VALIDATION

**EN.** Recomputed tax total = VAT account, or an explained gap.

**FR.** Total de taxe recalculé = compte de TVA, ou écart expliqué.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Tolerating 1 TND per row over 5,000 rows.
- Recomputing the base from a rounded gross amount.

**FR**

- Tolérer 1 TND par ligne sur 5 000 lignes.
- Recalculer la base à partir d'un TTC arrondi.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| ROUND | ARRONDI | Excel 2016 or earlier | Available · Disponible |
| ABS | ABS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Set a tolerance per row and in total. A thousand small gaps make one big question.
>
> **FR.** Fixez la tolérance par ligne et au total. Mille petits écarts font une grosse question.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-007](../../09-Finance-Accounting/prompts/GR-FIN-007.md) · Check sales tax consistency · Contrôler la cohérence de la taxe sur les ventes
- [GR-SCM-008](../../14-Supply-Chain/prompts/GR-SCM-008.md) · Check freight invoices · Contrôler les factures de transport
- [GR-DAX-028](../../06-DAX/prompts/GR-DAX-028.md) · Convert currencies without distorting trends · Convertir des devises sans fausser les tendances

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
