# GR-XLS-082 · Choose helpful conditional formatting

### Choisir une mise en forme conditionnelle qui aide

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-082)

| Field | Value |
|---|---|
| **ID** | GR-XLS-082 |
| **CATEGORY** | Excel · Reporting and Copilot |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Highlight what needs action, and nothing else.

**FR.** Mettre en évidence ce qui demande une action, et rien d'autre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Highlight what needs action, and nothing else.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Threshold: {{THRESHOLD}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Ask which action {{THRESHOLD}} triggers.
2. Write the formula rule with correct mixed references.
3. Add a sign readable without colour.
4. Limit to three rules and give their order.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rules, range, formula, order, legend.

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
Mettre en évidence ce qui demande une action, et rien d'autre.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Seuil : {{THRESHOLD}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Demande quelle action déclenche {{THRESHOLD}}.
2. Écris la règle par formule, avec les bonnes références mixtes.
3. Ajoute un signe lisible sans couleur.
4. Limite à trois règles et donne leur ordre.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Règles, plage, formule, ordre, légende.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rules, range, formula, order, legend.

**FR.** Règles, plage, formule, ordre, légende.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Whole row overdue: range A2:F500, formula `=AND($D2<$H$1,$E2="")`.

**FR.** Ligne entière en retard : plage A2:F500, formule `=ET($D2<$H$1;$E2="")`.

## VALIDATION · VALIDATION

**EN.** Fewer than 10% of rows are coloured.

**FR.** Moins de 10 % des lignes sont colorées.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Three colours on every cell.
- Forgetting the $ before the column.

**FR**

- Trois couleurs sur toutes les cellules.
- Oublier le $ devant la colonne.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| AND | ET | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If everything is red, nothing is.
>
> **FR.** Si tout est en rouge, plus rien ne l'est.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-021](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-021.md) · Replace complex conditional formatting · Remplacer une mise en forme conditionnelle complexe
- [GR-XLS-016](GR-XLS-016.md) · Create an automatic calendar or schedule · Créer un calendrier ou planning automatique
- [GR-DAX-007](../../06-DAX/prompts/GR-DAX-007.md) · Compute budget variances with the right sign · Calculer les écarts budgétaires avec le bon signe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
