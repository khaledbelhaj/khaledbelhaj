# GR-XPB-028 · Prepare a reliable source workbook

### Préparer un classeur source fiable

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-028)

| Field | Value |
|---|---|
| **ID** | GR-XPB-028 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Get an Excel file ready to feed Power BI without surprises.

**FR.** Mettre un fichier Excel en état d'alimenter Power BI sans surprise.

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
Get an Excel file ready to feed Power BI without surprises.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. Check headers, merged cells, totals, blank rows, types.
2. Turn into named tables.
3. Add validations and a version sheet.
4. Write the "never change this" rule.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Fix list, rules, message to contributors.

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
Mettre un fichier Excel en état d'alimenter Power BI sans surprise.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Contrôle en-têtes, cellules fusionnées, totaux, lignes vides, types.
2. Transforme en tableaux nommés.
3. Ajoute validations et feuille de version.
4. Rédige la règle « ce qu'il ne faut jamais changer ».

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Liste de corrections, règles, message aux contributeurs.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Fix list, rules, message to contributors.

**FR.** Liste de corrections, règles, message aux contributeurs.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Connect to table "tblSales", not to range A1:H2000: row 2001 will load.

**FR.** Se connecter au tableau « tblSales », pas à la plage A1:H2000 : la ligne 2001 sera chargée.

## VALIDATION · VALIDATION

**EN.** Add a row and a column: refresh succeeds.

**FR.** Ajoutez une ligne et une colonne : l'actualisation réussit.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Leaving a title above the headers.
- Renaming the file every month.

**FR**

- Laisser un titre au-dessus des en-têtes.
- Renommer le fichier chaque mois.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Name tables before connecting. Renaming them later breaks the query.
>
> **FR.** Nommez les tableaux avant de vous connecter. Les renommer ensuite casse la requête.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-006](../../15-Microsoft-Copilot/prompts/GR-COP-006.md) · Analyse a table with Copilot in Excel · Analyser un tableau avec Copilot dans Excel
- [GR-XPB-001](GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-XLS-077](../../04-Excel/prompts/GR-XLS-077.md) · Structure a workbook from the start · Structurer un classeur dès le départ

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
