# GR-XLS-050 · Analyse sales by region and product

### Analyser des ventes par région et produit

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-050)

| Field | Value |
|---|---|
| **ID** | GR-XLS-050 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Sales, Manager, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Find what explains the change in sales with three splits.

**FR.** Trouver ce qui explique la variation des ventes en trois découpages.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find what explains the change in sales with three splits.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Current period: {{PERIOD_CURRENT}}
- Reference period: {{PERIOD_REFERENCE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Compare {{PERIOD_CURRENT}} and {{PERIOD_REFERENCE}} by region, product and customer.
2. Compute each item's contribution to the total change.
3. Isolate price and volume increases.
4. Write three findings and one question.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three contribution tables, findings, open question.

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
Trouver ce qui explique la variation des ventes en trois découpages.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Période étudiée : {{PERIOD_CURRENT}}
- Période de référence : {{PERIOD_REFERENCE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Compare {{PERIOD_CURRENT}} et {{PERIOD_REFERENCE}} par région, produit et client.
2. Calcule la contribution de chaque élément à la variation totale.
3. Isole hausse de prix et hausse de volume.
4. Rédige trois constats et une question.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois tableaux de contribution, constats, question ouverte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three contribution tables, findings, open question.

**FR.** Trois tableaux de contribution, constats, question ouverte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Revenue +12.2% in 2025 after removing duplicates. South adds 6.5 points, Export 4.4, and North takes away 1.2.

**FR.** CA +12,2 % en 2025 après dédoublonnage. South apporte 6,5 points, Export 4,4, et North en retire 1,2.

## VALIDATION · VALIDATION

**EN.** Contributions within one split add up to 100% of the change.

**FR.** Les contributions d'un même découpage font 100 % de la variation.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Quoting the strongest growth on a tiny amount.
- Comparing without removing duplicates.

**FR**

- Citer la plus forte croissance sur un montant minuscule.
- Comparer sans retirer les doublons.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look for contribution, not rate. +300% on almost nothing does not pay salaries.
>
> **FR.** Cherchez la contribution, pas le taux. +300 % sur presque rien ne paie pas les salaires.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-004](../../08-Data-Analysis/prompts/GR-DAT-004.md) · Break down a change by contribution · Décomposer une évolution par contribution
- [GR-CTL-003](../../10-Management-Control/prompts/GR-CTL-003.md) · Split a variance into price, volume and mix · Décomposer un écart en prix, volume et mix
- [GR-SAL-005](../../12-Sales-Marketing/prompts/GR-SAL-005.md) · Find relevant cross-sales · Trouver des ventes complémentaires pertinentes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
