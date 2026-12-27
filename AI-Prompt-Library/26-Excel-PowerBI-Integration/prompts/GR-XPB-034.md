# GR-XPB-034 · Reconcile a model with accounting

### Rapprocher un modèle avec la comptabilité

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-034)

| Field | Value |
|---|---|
| **ID** | GR-XPB-034 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Explain the gap between the report's figure and the ledger's.

**FR.** Expliquer l'écart entre le chiffre du rapport et celui du grand livre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{POWERBI_RESULTS}}` | Power BI results | Résultats Power BI | March sales: 266,980 · Ventes de mars : 266 980 |
| `{{LEDGER_LINES}}` | Ledger lines | Lignes du grand livre | date;reference;amount · date;référence;montant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Explain the gap between the report's figure and the ledger's.

# Data supplied
- Power BI results: {{POWERBI_RESULTS}}
- Ledger lines: {{LEDGER_LINES}}

# Method
1. Define both scopes and their normal differences: date, credit notes, accruals.
2. Build the bridge table.
3. Isolate what remains unexplained.
4. Say who must correct it.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Bridge table, remainder, actions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Expliquer l'écart entre le chiffre du rapport et celui du grand livre.

# Données fournies
- Résultats Power BI : {{POWERBI_RESULTS}}
- Lignes du grand livre : {{LEDGER_LINES}}

# Méthode
1. Définis les deux périmètres et leurs différences normales : date, avoirs, provisions.
2. Construis le tableau de passage.
3. Isole ce qui reste sans explication.
4. Indique qui doit corriger.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de passage, reste, actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Bridge table, remainder, actions.

**FR.** Tableau de passage, reste, actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Report 1,240; credit notes missing -35; sales invoiced in January -20; ledger 1,185. Remainder: 0.

**FR.** Rapport 1 240 ; avoirs non repris -35 ; ventes facturées en janvier -20 ; comptabilité 1 185. Reste : 0.

## VALIDATION · VALIDATION

**EN.** The remainder is zero, or dated, sized and assigned.

**FR.** Le reste est nul ou daté, chiffré et attribué.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Mentioning a "scope difference" without sizing it.
- Redoing the work by hand every month.

**FR**

- Parler d'« écart de périmètre » sans le chiffrer.
- Refaire le travail chaque mois à la main.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Put the bridge table in the report. The question will not come back.
>
> **FR.** Mettez le tableau de passage dans le rapport. La question ne reviendra plus.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-001](../../09-Finance-Accounting/prompts/GR-FIN-001.md) · Reconcile a bank statement with the ledger · Rapprocher un relevé bancaire et le grand livre
- [GR-PBI-008](../../03-Power-BI/prompts/GR-PBI-008.md) · Set up a bridge table · Mettre en place une table de pont
- [GR-AGT-005](../../16-AI-Agents/prompts/GR-AGT-005.md) · Accounting assistant agent · Agent assistant comptable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
