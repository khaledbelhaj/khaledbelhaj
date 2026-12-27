# GR-XLS-025 · Create correct calculated fields in a PivotTable

### Créer des champs calculés justes dans un TCD

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-025)

| Field | Value |
|---|---|
| **ID** | GR-XLS-025 |
| **CATEGORY** | Excel · PivotTables and Power Pivot |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Get exact ratios at PivotTable subtotals.

**FR.** Obtenir des ratios exacts aux sous-totaux d'un tableau croisé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_DEFINITION}}` | Indicator definition | Définition de l'indicateur | On-time deliveries ÷ total deliveries · Livraisons à l'heure ÷ livraisons totales |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get exact ratios at PivotTable subtotals.

# Data supplied
- Indicator definition: {{KPI_DEFINITION}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check whether {{KPI_DEFINITION}} can be a calculated field, which works on sums.
2. Write the field formula.
3. Show a case where it fails, such as a weighted average.
4. Then suggest a Power Pivot measure.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Verdict, formula, counter-example, replacement measure.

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
Obtenir des ratios exacts aux sous-totaux d'un tableau croisé.

# Données fournies
- Définition de l'indicateur : {{KPI_DEFINITION}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie si {{KPI_DEFINITION}} peut être un champ calculé, qui travaille sur des sommes.
2. Écris la formule du champ.
3. Montre un cas où il se trompe, comme une moyenne pondérée.
4. Propose alors une mesure Power Pivot.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Verdict, formule, contre-exemple, mesure de remplacement.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Verdict, formula, counter-example, replacement measure.

**FR.** Verdict, formule, contre-exemple, mesure de remplacement.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Margin %: `=(net_amount-cost_amount)/net_amount` is right at the total because it is computed on sums.

**FR.** Marge % : `=(net_amount-cost_amount)/net_amount` est juste au total, car calculée sur les sommes.

## VALIDATION · VALIDATION

**EN.** Recompute one subtotal by hand.

**FR.** Recalculez un sous-total à la main.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Averaging a column of percentages.
- Using price × quantity as a calculated field: it is sum × sum.

**FR**

- Faire la moyenne d'une colonne de pourcentages.
- Utiliser prix × quantité en champ calculé : c'est somme × somme.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Price × quantity as a calculated field is the quietest PivotTable error.
>
> **FR.** Prix × quantité en champ calculé est l'erreur la plus discrète des tableaux croisés.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-020](../../06-DAX/prompts/GR-DAX-020.md) · Choose between measure, calculated column and Power Query · Choisir entre mesure, colonne calculée et Power Query
- [GR-XPB-016](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-XPB-006](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-006.md) · Migrate PivotTables to Power BI · Migrer des tableaux croisés vers Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
