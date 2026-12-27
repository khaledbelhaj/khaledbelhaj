# GR-XLS-033 · Compare budget and actuals with commentary

### Comparer budget et réalisé avec commentaire

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-033)

| Field | Value |
|---|---|
| **ID** | GR-XLS-033 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Produce a readable variance table and comments that really explain.

**FR.** Produire un tableau d'écarts lisible et des commentaires qui expliquent vraiment.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{MATERIALITY}}` | Materiality | Seuil de signification | 5,000 or 5% · 5 000 ou 5 % |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a readable variance table and comments that really explain.

# Data supplied
- Budget data: {{BUDGET_DATA}}
- Actual data: {{ACTUAL_DATA}}
- Materiality: {{MATERIALITY}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Align labels in {{BUDGET_DATA}} and {{ACTUAL_DATA}}.
2. Compute variance in value, in % and profit impact.
3. Keep variances above {{MATERIALITY}}.
4. For each write: fact, cause to confirm, action.

# Rules
- Do not invent a cause: write "to confirm" if it is not provided.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, variance table, three-part comments.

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
Produire un tableau d'écarts lisible et des commentaires qui expliquent vraiment.

# Données fournies
- Données de budget : {{BUDGET_DATA}}
- Données réalisées : {{ACTUAL_DATA}}
- Seuil de signification : {{MATERIALITY}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Aligne les libellés de {{BUDGET_DATA}} et {{ACTUAL_DATA}}.
2. Calcule écart en valeur, en % et impact sur le résultat.
3. Retiens les écarts supérieurs à {{MATERIALITY}}.
4. Rédige pour chacun : fait, cause à confirmer, action.

# Règles
- N'invente pas de cause : écris « à confirmer » si elle n'est pas fournie.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, tableau d'écarts, commentaires en trois temps.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, variance table, three-part comments.

**FR.** Formules, tableau d'écarts, commentaires en trois temps.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Advertising: +22,311 since April. Cause to confirm with marketing. Action: review the Q1 commitment.

**FR.** Publicité : +22 311 depuis avril. Cause à confirmer avec le marketing. Action : revoir l'engagement du T1.

## VALIDATION · VALIDATION

**EN.** Detailed variances add up to the total variance.

**FR.** La somme des écarts détaillés égale l'écart total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Commenting "overspend due to an increase".
- Forgetting a cost centre's missing month.

**FR**

- Commenter « dépassement dû à une hausse ».
- Oublier le mois manquant d'un centre.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A comment that repeats the figure is not a comment. Look for the verb.
>
> **FR.** Un commentaire qui répète le chiffre n'est pas un commentaire. Cherchez le verbe.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-009](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète
- [GR-FIN-016](../../09-Finance-Accounting/prompts/GR-FIN-016.md) · Explain income statement variances · Expliquer les écarts d'un compte de résultat
- [GR-AGT-004](../../16-AI-Agents/prompts/GR-AGT-004.md) · Management controller agent · Agent contrôleur de gestion

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
