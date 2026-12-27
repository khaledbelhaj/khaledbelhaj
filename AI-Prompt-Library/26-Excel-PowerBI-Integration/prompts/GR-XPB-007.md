# GR-XPB-007 · Compare Excel and Power BI results

### Comparer les résultats d'Excel et de Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-007)

| Field | Value |
|---|---|
| **ID** | GR-XPB-007 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Prove figures are equal, or explain every gap, before switching.

**FR.** Prouver l'égalité des chiffres, ou expliquer chaque écart, avant la bascule.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_RESULTS}}` | Excel results | Résultats Excel | March sales: 268,410 · Ventes de mars : 268 410 |
| `{{POWERBI_RESULTS}}` | Power BI results | Résultats Power BI | March sales: 266,980 · Ventes de mars : 266 980 |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prove figures are equal, or explain every gap, before switching.

# Data supplied
- Excel results: {{EXCEL_RESULTS}}
- Power BI results: {{POWERBI_RESULTS}}
- Tolerance: {{TOLERANCE}}

# Method
1. Align both tables at the same grain.
2. Compute gap in value and status from {{TOLERANCE}}.
3. Group gaps by month, entity, account.
4. For each group suggest the hypothesis and the test.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Reconciliation table, gap groups, tests, conclusion.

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
Prouver l'égalité des chiffres, ou expliquer chaque écart, avant la bascule.

# Données fournies
- Résultats Excel : {{EXCEL_RESULTS}}
- Résultats Power BI : {{POWERBI_RESULTS}}
- Tolérance : {{TOLERANCE}}

# Méthode
1. Aligne les deux tableaux au même grain.
2. Calcule écart en valeur et statut selon {{TOLERANCE}}.
3. Regroupe les écarts par mois, entité, compte.
4. Propose pour chaque groupe l'hypothèse et le test.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de rapprochement, groupes d'écarts, tests, conclusion.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Reconciliation table, gap groups, tests, conclusion.

**FR.** Tableau de rapprochement, groupes d'écarts, tests, conclusion.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 72 comparisons: 70 equal; IT in September blank on both sides; Marketing in November at 0 in Power BI because of the "Mktg" label.

**FR.** 72 comparaisons : 70 égales ; IT en septembre vide des deux côtés ; Marketing en novembre à 0 dans Power BI à cause du libellé « Mktg ».

## VALIDATION · VALIDATION

**EN.** A second person redoes three random comparisons.

**FR.** Une seconde personne refait trois comparaisons au hasard.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing the grand total only.
- Adjusting Power BI to copy an Excel error.

**FR**

- Comparer seulement le total général.
- Ajuster Power BI pour copier une erreur d'Excel.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Excel is not the truth. It is only the previous figure.
>
> **FR.** Excel n'est pas la vérité. C'est seulement l'ancien chiffre.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-036](GR-XPB-036.md) · Generate a shared Excel and Power BI test set · Générer un jeu de test commun Excel et Power BI
- [GR-PBI-027](../../03-Power-BI/prompts/GR-PBI-027.md) · Explain a gap between two reports · Expliquer un écart entre deux rapports
- [GR-DAT-006](../../08-Data-Analysis/prompts/GR-DAT-006.md) · Design an honest before-and-after test · Concevoir un test avant et après honnête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
