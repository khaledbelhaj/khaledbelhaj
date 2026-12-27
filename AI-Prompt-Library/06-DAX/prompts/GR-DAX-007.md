# GR-DAX-007 · Compute budget variances with the right sign

### Calculer les écarts budgétaires avec le bon signe

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-007)

| Field | Value |
|---|---|
| **ID** | GR-DAX-007 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Write variances where "favourable" always means favourable, for revenue and for costs.

**FR.** Écrire des écarts où « favorable » veut toujours dire favorable, pour les produits comme pour les charges.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ACTUAL_MEASURE}}` | Actuals measure | Mesure du réalisé | [Actual Amount] · [Actual Amount] |
| `{{BUDGET_MEASURE}}` | Budget measure | Mesure du budget | [Budget Amount] · [Budget Amount] |
| `{{ACCOUNT_TYPES}}` | Accounts and their type | Comptes et leur type | 512000 Bank = asset · 512000 Banque = actif |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write variances where "favourable" always means favourable, for revenue and for costs.

# Data supplied
- Actuals measure: {{ACTUAL_MEASURE}}
- Budget measure: {{BUDGET_MEASURE}}
- Accounts and their type: {{ACCOUNT_TYPES}}

# Method
1. Build variance in value and % from {{ACTUAL_MEASURE}} and {{BUDGET_MEASURE}}.
2. Flip the sign using {{ACCOUNT_TYPES}}: higher revenue is favourable, higher cost is unfavourable.
3. Handle a zero or missing budget.
4. Check the total when revenue and costs are mixed.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three measures, sign truth table, suggested conditional formatting.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Écrire des écarts où « favorable » veut toujours dire favorable, pour les produits comme pour les charges.

# Données fournies
- Mesure du réalisé : {{ACTUAL_MEASURE}}
- Mesure du budget : {{BUDGET_MEASURE}}
- Comptes et leur type : {{ACCOUNT_TYPES}}

# Méthode
1. Construis l'écart en valeur et en % à partir de {{ACTUAL_MEASURE}} et {{BUDGET_MEASURE}}.
2. Inverse le signe selon {{ACCOUNT_TYPES}} : un produit supérieur est favorable, une charge supérieure est défavorable.
3. Gère le budget nul ou absent.
4. Vérifie le comportement au total quand produits et charges se mélangent.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois mesures, tableau de vérité des signes, mise en forme conditionnelle proposée.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three measures, sign truth table, suggested conditional formatting.

**FR.** Trois mesures, tableau de vérité des signes, mise en forme conditionnelle proposée.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Rent: budget 4,000, actual 4,200. Raw variance +200, profit impact -200, so unfavourable.

**FR.** Loyer : budget 4 000, réalisé 4 200. Écart brut +200, impact résultat -200, donc défavorable.

## VALIDATION · VALIDATION

**EN.** Test an over-budget cost, an over-budget revenue and a zero budget.

**FR.** Testez une charge en dépassement, un produit en dépassement et un budget à zéro.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Colouring every positive variance green.
- Dividing by a zero budget.

**FR**

- Colorer en vert tout écart positif.
- Diviser par un budget nul.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Name the measure "Profit impact" rather than "Variance": the sign becomes obvious to everyone.
>
> **FR.** Nommez la mesure « Impact résultat » plutôt que « Écart » : le signe devient évident pour tout le monde.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-002](../../10-Management-Control/prompts/GR-CTL-002.md) · Analyse budget versus actual variances · Analyser les écarts entre budget et réalisé
- [GR-XLS-033](../../04-Excel/prompts/GR-XLS-033.md) · Compare budget and actuals with commentary · Comparer budget et réalisé avec commentaire
- [GR-XPB-009](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
