# GR-XLS-028 · Group dates and amounts into bands

### Grouper des dates et des montants en tranches

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-028)

| Field | Value |
|---|---|
| **ID** | GR-XLS-028 |
| **CATEGORY** | Excel · PivotTables and Power Pivot |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Get an analysis by month, quarter or amount band.

**FR.** Obtenir une analyse par mois, trimestre ou tranche de montant.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{BAND_RULES}}` | Band rules | Règles de tranches | Small: under 500, medium: 500 to 5,000 · Petit : moins de 500, moyen : 500 à 5 000 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get an analysis by month, quarter or amount band.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Band rules: {{BAND_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Explain built-in PivotTable grouping and its limits.
2. Suggest a calculated column when {{BAND_RULES}} is irregular.
3. Write the band formula and its sort key.
4. Check that each row falls into exactly one band.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Steps, formula, sort key, check.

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
Obtenir une analyse par mois, trimestre ou tranche de montant.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles de tranches : {{BAND_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Explique le groupement intégré du tableau croisé et ses limites.
2. Propose une colonne calculée quand {{BAND_RULES}} est irrégulière.
3. Écris la formule de tranche et sa clé de tri.
4. Vérifie que chaque ligne tombe dans une seule tranche.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étapes, formule, clé de tri, contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Steps, formula, sort key, check.

**FR.** Étapes, formule, clé de tri, contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "1. Under 1,000", "2. 1,000 to 5,000", "3. Over 5,000": the number keeps the order.

**FR.** « 1. Moins de 1 000 », « 2. 1 000 à 5 000 », « 3. Plus de 5 000 » : le numéro garde l'ordre.

## VALIDATION · VALIDATION

**EN.** Band counts add up to the row count.

**FR.** La somme des effectifs par tranche égale le nombre de lignes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- "Cannot group that selection": a blank or text date in the column.
- Letting two bands overlap.

**FR**

- « Impossible de grouper » : une date vide ou en texte dans la colonne.
- Laisser deux tranches se chevaucher.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| LOOKUP | RECHERCHE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Choose bands that trigger different actions, not equal bands.
>
> **FR.** Choisissez des tranches qui déclenchent une action différente, pas des tranches égales.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-029](GR-XLS-029.md) · Build an ageing report for unpaid invoices · Bâtir une balance âgée des factures impayées
- [GR-XLS-045](GR-XLS-045.md) · Convert amounts into several currencies · Convertir des montants en plusieurs devises
- [GR-XPB-016](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
