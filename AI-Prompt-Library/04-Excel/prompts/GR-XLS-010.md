# GR-XLS-010 · Extract a filtered and sorted view

### Extraire une vue filtrée et triée

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-010)

| Field | Value |
|---|---|
| **ID** | GR-XLS-010 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Create a live list from a dataset without copy and paste.

**FR.** Créer une liste vivante à partir d'une base, sans copier-coller.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{FILTER_CRITERIA}}` | Filter criteria | Critères de filtre | South region, amount over 1,000 · Région Sud, montant supérieur à 1 000 |
| `{{SORT_ORDER}}` | Sort order | Ordre de tri | Amount, descending · Montant décroissant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create a live list from a dataset without copy and paste.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Filter criteria: {{FILTER_CRITERIA}}
- Sort order: {{SORT_ORDER}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Write the formula filtering on {{FILTER_CRITERIA}}.
2. Sort by {{SORT_ORDER}} and choose useful columns.
3. Combine criteria: AND with *, OR with +.
4. Handle "no result".

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formula, AND and OR variants, 2016 alternative.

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
Créer une liste vivante à partir d'une base, sans copier-coller.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Critères de filtre : {{FILTER_CRITERIA}}
- Ordre de tri : {{SORT_ORDER}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Écris la formule qui filtre selon {{FILTER_CRITERIA}}.
2. Trie selon {{SORT_ORDER}} et choisis les colonnes utiles.
3. Combine plusieurs critères : ET avec *, OU avec +.
4. Prévois « aucun résultat ».

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule, variante ET et OU, alternative 2016.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formula, AND and OR variants, 2016 alternative.

**FR.** Formule, variante ET et OU, alternative 2016.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=SORT(FILTER(Tickets,(Tickets[priority]="High")*(Tickets[csat]<=2),"No ticket"),2,-1)`

**FR.** `=TRIER(FILTRE(Tickets;(Tickets[priority]="High")*(Tickets[csat]<=2);"Aucun ticket");2;-1)`

## VALIDATION · VALIDATION

**EN.** The row count equals a COUNTIFS on the same criteria.

**FR.** Le nombre de lignes égale un NB.SI.ENS sur les mêmes critères.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using AND() inside FILTER: it returns a single TRUE or FALSE.
- Forgetting the headers.

**FR**

- Utiliser ET() dans FILTRE : le résultat est un seul VRAI ou FAUX.
- Oublier les en-têtes.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| FILTER | FILTRE | Excel 2021, Microsoft 365 | Advanced Filter, or INDEX with AGGREGATE filled down · Filtre avancé, ou INDEX avec AGREGAT recopié vers le bas |
| SORT | TRIER | Excel 2021, Microsoft 365 | Manual sort, or RANK with INDEX and MATCH · Tri manuel, ou RANG avec INDEX et EQUIV |
| COUNTIFS | NB.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Customer_Service.xlsx](../../datasets/Customer_Service.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Turn the source into a table: the view will extend by itself.
>
> **FR.** Convertissez la source en tableau : la vue s'étendra toute seule.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-003](GR-XLS-003.md) · Return every match, not just the first · Renvoyer toutes les correspondances, pas seulement la première
- [GR-SQL-009](../../07-SQL/prompts/GR-SQL-009.md) · Build a reporting view for Power BI · Construire une vue de reporting pour Power BI
- [GR-COP-010](../../15-Microsoft-Copilot/prompts/GR-COP-010.md) · Prepare your day with Copilot · Préparer sa journée avec Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
