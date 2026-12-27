# GR-XPB-009 · Build a full Budget vs Actual solution

### Construire une solution Budget contre Réalisé complète

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-009)

| Field | Value |
|---|---|
| **ID** | GR-XPB-009 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Link a budget entered in Excel with accounting actuals in one model.

**FR.** Relier un budget saisi dans Excel et un réalisé comptable dans un même modèle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{SHARED_DIMENSIONS}}` | Shared dimensions | Dimensions partagées | Date, region · Date, région |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Link a budget entered in Excel with accounting actuals in one model.

# Data supplied
- Budget data: {{BUDGET_DATA}}
- Actual data: {{ACTUAL_DATA}}
- Shared dimensions: {{SHARED_DIMENSIONS}}

# Method
1. Define the budget input format and its long table.
2. Build shared dimensions and account mapping rules.
3. Write budget, actual, variance and profit-impact measures.
4. Add checks, budget versions and comments.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagram, input template, measures, sample page, checks.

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
Relier un budget saisi dans Excel et un réalisé comptable dans un même modèle.

# Données fournies
- Données de budget : {{BUDGET_DATA}}
- Données réalisées : {{ACTUAL_DATA}}
- Dimensions partagées : {{SHARED_DIMENSIONS}}

# Méthode
1. Définis le format de saisie du budget et sa table longue.
2. Construis dimensions communes et règles de correspondance des comptes.
3. Écris les mesures budget, réalisé, écart et impact résultat.
4. Ajoute contrôles, versions de budget et commentaire.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma, modèle de saisie, mesures, page type, contrôles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagram, input template, measures, sample page, checks.

**FR.** Schéma, modèle de saisie, mesures, page type, contrôles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Versions: "Initial", "Revised June". A slicer picks the compared version, never a new column.

**FR.** Versions : « Initial », « Révisé juin ». Un segment choisit la version comparée, jamais une nouvelle colonne.

## VALIDATION · VALIDATION

**EN.** Excel budget = model budget; actuals = trial balance.

**FR.** Budget Excel = budget du modèle ; réalisé = balance comptable.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Linking budget and actuals directly.
- Letting users enter the budget in a cross-tab.

**FR**

- Relier directement budget et réalisé.
- Laisser saisir le budget dans un tableau croisé.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Entry stays in Excel, truth in the model. That is the right split.
>
> **FR.** La saisie reste dans Excel, la vérité dans le modèle. C'est le bon partage.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-033](../../04-Excel/prompts/GR-XLS-033.md) · Compare budget and actuals with commentary · Comparer budget et réalisé avec commentaire
- [GR-XPB-031](GR-XPB-031.md) · Create an Excel vs Power BI control page · Créer une page de contrôle Excel contre Power BI
- [GR-DAX-007](../../06-DAX/prompts/GR-DAX-007.md) · Compute budget variances with the right sign · Calculer les écarts budgétaires avec le bon signe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
