# GR-XLS-034 · Measure how reliable a cash forecast is

### Mesurer la fiabilité d'une prévision de trésorerie

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-034)

| Field | Value |
|---|---|
| **ID** | GR-XLS-034 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Compare forecast and actual every week to correct the next forecasts.

**FR.** Comparer chaque semaine le prévu et le réel pour corriger les prochaines prévisions.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FORECAST_VALUES}}` | Forecast values | Valeurs prévues | April 5,200, May 4,900 · Avril 5 200, mai 4 900 |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare forecast and actual every week to correct the next forecasts.

# Data supplied
- Forecast values: {{FORECAST_VALUES}}
- Actual data: {{ACTUAL_DATA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Keep a dated copy of each forecast.
2. Compute the variance by week and by type of flow.
3. Separate timing shift from a real amount error.
4. Suggest a correction for flows that are always too optimistic.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of forecast, actual, variance, cause; correction by type of flow.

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
Comparer chaque semaine le prévu et le réel pour corriger les prochaines prévisions.

# Données fournies
- Valeurs prévues : {{FORECAST_VALUES}}
- Données réalisées : {{ACTUAL_DATA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Garde une copie datée de chaque prévision.
2. Calcule l'écart par semaine et par nature de flux.
3. Sépare décalage de date et vraie erreur de montant.
4. Propose une correction pour les flux toujours trop optimistes.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau prévu, réel, écart, cause ; correction par nature de flux.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of forecast, actual, variance, cause; correction by type of flow.

**FR.** Tableau prévu, réel, écart, cause ; correction par nature de flux.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Receipts forecast 80,000, received 62,000. 15,000 arrive the following week: timing. 3,000 is disputed: error.

**FR.** Encaissements prévus 80 000, reçus 62 000. 15 000 arrivent la semaine suivante : décalage. 3 000 restent contestés : erreur.

## VALIDATION · VALIDATION

**EN.** Timing + error = total variance.

**FR.** Décalage + erreur = écart total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Overwriting the previous forecast.
- Offsetting a late customer with a good surprise.

**FR**

- Écraser la prévision précédente.
- Compenser un retard client par une bonne surprise.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| ABS | ABS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Put the date of each forecast in the sheet name. Without it, nobody learns anything.
>
> **FR.** Notez la date de chaque prévision dans le nom de l'onglet. Sans cela, on n'apprend rien.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-015](../../09-Finance-Accounting/prompts/GR-FIN-015.md) · Build a 13-week cash forecast · Construire une prévision de trésorerie à 13 semaines
- [GR-DAT-008](../../08-Data-Analysis/prompts/GR-DAT-008.md) · Forecast a monthly series and measure the error · Prévoir une série mensuelle et mesurer l'erreur
- [GR-VIZ-019](../../20-Data-Visualization/prompts/GR-VIZ-019.md) · Visualise forecast uncertainty · Visualiser l'incertitude d'une prévision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
