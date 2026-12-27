# GR-XPB-013 · Produce a data dictionary from a workbook

### Produire un dictionnaire de données depuis un classeur

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-013)

| Field | Value |
|---|---|
| **ID** | GR-XPB-013 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Describe each useful column with its definition, origin and rule.

**FR.** Décrire chaque colonne utile avec sa définition, son origine et sa règle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Describe each useful column with its definition, origin and rule.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. For each column: clear name, definition, type, example, allowed values.
2. Separate what is observed from what is assumed.
3. Spot columns with the same name and different meaning.
4. Prepare the approval list.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Importable CSV table, approval list.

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
Décrire chaque colonne utile avec sa définition, son origine et sa règle.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Pour chaque colonne : nom clair, définition, type, exemple, valeurs admises.
2. Distingue ce qui est observé de ce qui est supposé.
3. Relève les colonnes de même nom au sens différent.
4. Prépare la liste des validations.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau au format CSV importable, liste à valider.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Importable CSV table, approval list.

**FR.** Tableau au format CSV importable, liste à valider.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `amount`: planned value in Budget; booked value in Actual, with one negative sign to explain.

**FR.** `amount` : dans Budget, montant prévu ; dans Actual, montant comptabilisé, un signe négatif à expliquer.

## VALIDATION · VALIDATION

**EN.** Each owner approves their columns.

**FR.** Chaque propriétaire valide ses colonnes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Publishing assumed definitions as official.
- Describing 200 columns of which 30 are used.

**FR**

- Publier des définitions supposées comme officielles.
- Décrire 200 colonnes dont 30 servent.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Paste approved definitions into the model descriptions: they will show on hover.
>
> **FR.** Collez les définitions validées dans les descriptions du modèle : elles apparaîtront au survol.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-010](../../03-Power-BI/prompts/GR-PBI-010.md) · Document a semantic model · Documenter automatiquement un modèle sémantique
- [GR-DAT-001](../../08-Data-Analysis/prompts/GR-DAT-001.md) · Explore an unknown dataset · Explorer un jeu de données inconnu
- [GR-XLS-077](../../04-Excel/prompts/GR-XLS-077.md) · Structure a workbook from the start · Structurer un classeur dès le départ

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
