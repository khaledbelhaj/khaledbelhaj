# GR-XLS-003 · Return every match, not just the first

### Renvoyer toutes les correspondances, pas seulement la première

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-003)

| Field | Value |
|---|---|
| **ID** | GR-XLS-003 |
| **CATEGORY** | Excel · Lookup and references |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** List every row for a customer or an order.

**FR.** Lister toutes les lignes d'un client ou d'une commande.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{FILTER_CRITERIA}}` | Filter criteria | Critères de filtre | South region, amount over 1,000 · Région Sud, montant supérieur à 1 000 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
List every row for a customer or an order.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Filter criteria: {{FILTER_CRITERIA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. State whether the expected result is a list, a joined text or a total.
2. Write the formula for {{FILTER_CRITERIA}}.
3. Handle no result and the space needed below the cell.
4. Give the solution without dynamic functions.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Main formula, text variant, Excel 2016 alternative.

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
Lister toutes les lignes d'un client ou d'une commande.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Critères de filtre : {{FILTER_CRITERIA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Précise si le résultat attendu est une liste, un texte réuni ou un total.
2. Écris la formule selon {{FILTER_CRITERIA}}.
3. Prévois le cas sans résultat et l'espace nécessaire sous la cellule.
4. Donne la solution sans fonction dynamique.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule principale, variante texte, alternative Excel 2016.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Main formula, text variant, Excel 2016 alternative.

**FR.** Formule principale, variante texte, alternative Excel 2016.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=TEXTJOIN(", ",TRUE,FILTER(Orders[po_id],Orders[supplier_id]="S03","None"))`

**FR.** `=JOINDRE.TEXTE(", ";VRAI;FILTRE(Orders[po_id];Orders[supplier_id]="S03";"Aucune"))`

## VALIDATION · VALIDATION

**EN.** The number of rows returned equals a COUNTIF on the same criterion.

**FR.** Le nombre de lignes renvoyées égale un NB.SI sur le même critère.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Typing under the formula and causing #SPILL!.
- Looking for several results with VLOOKUP.

**FR**

- Écrire sous la formule et provoquer #EPARS!.
- Chercher plusieurs résultats avec RECHERCHEV.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| FILTER | FILTRE | Excel 2021, Microsoft 365 | Advanced Filter, or INDEX with AGGREGATE filled down · Filtre avancé, ou INDEX avec AGREGAT recopié vers le bas |
| TEXTJOIN | JOINDRE.TEXTE | Excel 2019, Microsoft 365 | & operator with helper columns · Opérateur & avec colonnes d'aide |
| COUNTIF | NB.SI | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A spill area must stay empty. Put these formulas on a dedicated sheet.
>
> **FR.** Une zone de propagation doit rester vide. Placez ces formules dans une feuille dédiée.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-002](GR-XLS-002.md) · Cross row and column with INDEX and MATCH · Croiser ligne et colonne avec INDEX et EQUIV
- [GR-XLS-010](GR-XLS-010.md) · Extract a filtered and sorted view · Extraire une vue filtrée et triée
- [GR-SCM-004](../../14-Supply-Chain/prompts/GR-SCM-004.md) · Identify and handle dead stock · Identifier et traiter les stocks dormants

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
