# GR-XLS-041 · Assess an investment with NPV and IRR

### Évaluer un investissement avec VAN et TRI

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-041)

| Field | Value |
|---|---|
| **ID** | GR-XLS-041 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Compare projects on cash flows without being fooled by a single metric.

**FR.** Comparer des projets sur leurs flux, sans se laisser tromper par un seul indicateur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CASH_FLOWS}}` | Cash flows | Flux de trésorerie | -50,000; 15,000 a year for 5 years · -50 000 ; 15 000 par an pendant 5 ans |
| `{{DISCOUNT_RATE}}` | Discount rate | Taux d'actualisation | 8% · 8 % |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare projects on cash flows without being fooled by a single metric.

# Data supplied
- Cash flows: {{CASH_FLOWS}}
- Discount rate: {{DISCOUNT_RATE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check signs, dates and after-tax status of {{CASH_FLOWS}}.
2. Compute NPV, IRR and payback with {{DISCOUNT_RATE}}.
3. Explain when IRR misleads.
4. Test the rate and the first cash flow.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Comparison table, formulas, sensitivity, reasoned opinion.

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
Comparer des projets sur leurs flux, sans se laisser tromper par un seul indicateur.

# Données fournies
- Flux de trésorerie : {{CASH_FLOWS}}
- Taux d'actualisation : {{DISCOUNT_RATE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie signes, dates et caractère après impôt de {{CASH_FLOWS}}.
2. Calcule VAN, TRI et délai de récupération avec {{DISCOUNT_RATE}}.
3. Explique les cas où le TRI trompe.
4. Teste le taux et le premier flux.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau comparatif, formules, sensibilité, avis argumenté.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Comparison table, formulas, sensitivity, reasoned opinion.

**FR.** Tableau comparatif, formules, sensibilité, avis argumenté.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=B1+NPV(10%,B2:B5)` with -100,000 then 35,000 a year for 4 years: 10,945. The initial flow stays outside NPV.

**FR.** `=B1+VAN(10%;B2:B5)` avec -100 000 puis 35 000 par an sur 4 ans : 10 945. Le flux initial reste hors de VAN.

## VALIDATION · VALIDATION

**EN.** Discount each flow by hand and compare the sum.

**FR.** Actualisez chaque flux à la main et comparez la somme.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Including the initial flow in the NPV range.
- Choosing on IRR between projects of different sizes.

**FR**

- Inclure le flux initial dans la plage de VAN.
- Choisir sur le TRI entre deux projets de taille différente.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| NPV | VAN | Excel 2016 or earlier | Available · Disponible |
| IRR | TRI | Excel 2016 or earlier | Available · Disponible |
| XNPV | VAN.PAIEMENTS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** When NPV and IRR disagree, follow NPV and check project size.
>
> **FR.** Quand VAN et TRI se contredisent, suivez la VAN et vérifiez la taille des projets.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-021](../../09-Finance-Accounting/prompts/GR-FIN-021.md) · Evaluate an investment · Évaluer un investissement
- [GR-FIN-010](../../09-Finance-Accounting/prompts/GR-FIN-010.md) · Analyse cash flows · Analyser les flux de trésorerie
- [GR-FIN-007](../../09-Finance-Accounting/prompts/GR-FIN-007.md) · Check sales tax consistency · Contrôler la cohérence de la taxe sur les ventes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
