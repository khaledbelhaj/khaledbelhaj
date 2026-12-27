# GR-XLS-029 · Build an ageing report for unpaid invoices

### Bâtir une balance âgée des factures impayées

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-029)

| Field | Value |
|---|---|
| **ID** | GR-XLS-029 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Sort receivables by delay and prioritise reminders.

**FR.** Classer les créances par retard et prioriser les relances.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{AGEING_BANDS}}` | Ageing bands | Tranches d'ancienneté | 0, 1-30, 31-60, 61-90, over 90 days · 0, 1-30, 31-60, 61-90, plus de 90 jours |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Sort receivables by delay and prioritise reminders.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Closing date: {{CLOSING_DATE}}
- Ageing bands: {{AGEING_BANDS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Compute the open amount and delay at {{CLOSING_DATE}}.
2. Assign each invoice to a band of {{AGEING_BANDS}}.
3. Summarise by customer and band.
4. Rank reminders by overdue amount, then age.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Calculated columns, customer × band table, reminder list.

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
Classer les créances par retard et prioriser les relances.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Date de clôture : {{CLOSING_DATE}}
- Tranches d'ancienneté : {{AGEING_BANDS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Calcule le reste dû et le retard à {{CLOSING_DATE}}.
2. Affecte chaque facture à une tranche de {{AGEING_BANDS}}.
3. Synthétise par client et par tranche.
4. Classe les relances par montant en retard, puis ancienneté.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Colonnes calculées, tableau client × tranche, liste de relance.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Calculated columns, customer × band table, reminder list.

**FR.** Colonnes calculées, tableau client × tranche, liste de relance.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** At 2025-12-31 in Finance.xlsx: 24,766 overdue by 1 to 30 days, C007 first with 21,480.

**FR.** Au 31/12/2025 dans Finance.xlsx : 24 766 en retard de 1 à 30 jours, C007 en tête avec 21 480.

## VALIDATION · VALIDATION

**EN.** Ageing total = total open amounts = customer account balance.

**FR.** Total de la balance âgée = total des restes dus = solde du compte clients.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using TODAY() for a month-end position.
- Counting credit notes as overdue.

**FR**

- Calculer avec AUJOURDHUI() une situation de fin de mois.
- Compter les avoirs comme des retards.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| LOOKUP | RECHERCHE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Fix the closing date in a cell. Otherwise the report changes every morning.
>
> **FR.** Figez la date d'arrêté dans une cellule. Sinon, le rapport change chaque matin.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-012](../../09-Finance-Accounting/prompts/GR-FIN-012.md) · Analyse receivables by age · Analyser les créances clients par ancienneté
- [GR-XLS-028](GR-XLS-028.md) · Group dates and amounts into bands · Grouper des dates et des montants en tranches
- [GR-FIN-013](../../09-Finance-Accounting/prompts/GR-FIN-013.md) · Write graduated customer reminders · Rédiger une relance client graduée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
