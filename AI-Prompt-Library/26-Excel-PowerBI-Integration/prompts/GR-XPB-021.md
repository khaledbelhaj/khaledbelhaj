# GR-XPB-021 · Replace complex conditional formatting

### Remplacer une mise en forme conditionnelle complexe

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-021)

| Field | Value |
|---|---|
| **ID** | GR-XPB-021 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Reproduce a workbook's visual alerts in Power BI.

**FR.** Reproduire dans Power BI les alertes visuelles d'un classeur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CONDITIONAL_RULES}}` | Conditions to apply | Conditions à appliquer | Discount if quantity ≥ 100 and Pro customer · Remise si quantité ≥ 100 et client Pro |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Reproduce a workbook's visual alerts in Power BI.

# Data supplied
- Conditions to apply: {{CONDITIONAL_RULES}}
- Base measure: {{BASE_MEASURE}}

# Method
1. Translate {{CONDITIONAL_RULES}} into business conditions.
2. Write a colour or icon measure.
3. Check behaviour on totals.
4. Add a non-colour sign.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Measure, visual setting, test table.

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
Reproduire dans Power BI les alertes visuelles d'un classeur.

# Données fournies
- Conditions à appliquer : {{CONDITIONAL_RULES}}
- Mesure de base : {{BASE_MEASURE}}

# Méthode
1. Traduis {{CONDITIONAL_RULES}} en conditions métier.
2. Écris une mesure de couleur ou d'icône.
3. Vérifie le comportement au total.
4. Ajoute un signe non coloré.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Mesure, réglage du visuel, table de tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Measure, visual setting, test table.

**FR.** Mesure, réglage du visuel, table de tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Color = IF([Profit impact] < -10000, "#C2410C", IF([Profit impact] < 0, "#B45309", "#334155"))`

**FR.** `Color = IF([Profit impact] < -10000, "#C2410C", IF([Profit impact] < 0, "#B45309", "#334155"))`

## VALIDATION · VALIDATION

**EN.** Test just before and just after each threshold.

**FR.** Testez juste avant et juste après chaque seuil.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Copying eleven stacked rules.
- Colouring the total as well.

**FR**

- Reprendre onze règles superposées.
- Colorer aussi le total.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One well-chosen rule replaces eleven colours.
>
> **FR.** Une seule règle bien choisie remplace onze couleurs.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-082](../../04-Excel/prompts/GR-XLS-082.md) · Choose helpful conditional formatting · Choisir une mise en forme conditionnelle qui aide
- [GR-XPB-001](GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-XLS-005](../../04-Excel/prompts/GR-XLS-005.md) · Replace nested IFs · Remplacer des SI imbriqués

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
