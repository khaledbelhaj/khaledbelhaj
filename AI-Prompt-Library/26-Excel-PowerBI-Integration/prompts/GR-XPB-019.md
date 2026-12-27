# GR-XPB-019 · Replace VLOOKUPs with relationships

### Remplacer des RECHERCHEV par des relations

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-019)

| Field | Value |
|---|---|
| **ID** | GR-XPB-019 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Derive model relationships from a workbook's lookups.

**FR.** Déduire les relations d'un modèle à partir des recherches d'un classeur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Derive model relationships from a workbook's lookups.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Table structure: {{TABLE_STRUCTURE}}

# Method
1. Extract key, table and column of each lookup in {{EXCEL_FORMULAS}}.
2. Turn each pair into a one-to-many relationship.
3. Flag duplicate keys and approximate lookups.
4. List columns that become useless.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of lookup, relationship, obstacle; diagram.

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
Déduire les relations d'un modèle à partir des recherches d'un classeur.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Structure de la table : {{TABLE_STRUCTURE}}

# Méthode
1. Extrais de {{EXCEL_FORMULAS}} la clé, la table et la colonne de chaque recherche.
2. Transforme chaque couple en relation un à plusieurs.
3. Signale clés en double et recherches approchées.
4. Liste les colonnes devenues inutiles.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau recherche, relation, obstacle ; schéma.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of lookup, relationship, obstacle; diagram.

**FR.** Tableau recherche, relation, obstacle ; schéma.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Six VLOOKUPs to "Products" become one relationship and no copied column.

**FR.** Six RECHERCHEV vers « Produits » deviennent une relation et zéro colonne copiée.

## VALIDATION · VALIDATION

**EN.** No fact table key without a match.

**FR.** Aucune clé de la table de faits sans correspondance.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping copied columns on top of the relationship.
- Linking on the product name.

**FR**

- Garder les colonnes copiées en plus de la relation.
- Relier sur le nom du produit.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Every VLOOKUP is a relationship waiting to be drawn.
>
> **FR.** Chaque RECHERCHEV est une relation qui attend d'être dessinée.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-002](../../03-Power-BI/prompts/GR-PBI-002.md) · Audit a model's relationships · Auditer les relations d'un modèle
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot
- [GR-PBI-008](../../03-Power-BI/prompts/GR-PBI-008.md) · Set up a bridge table · Mettre en place une table de pont

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
