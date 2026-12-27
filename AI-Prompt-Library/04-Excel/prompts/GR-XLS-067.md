# GR-XLS-067 · Create a refreshable Excel dashboard

### Créer un tableau de bord Excel actualisable

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-067)

| Field | Value |
|---|---|
| **ID** | GR-XLS-067 |
| **CATEGORY** | Excel · Power Query in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Build a tracking page that updates in one click.

**FR.** Construire une page de suivi qui se met à jour en un clic.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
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
Build a tracking page that updates in one click.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Separate four sheets: data, calculations, dashboard, notes.
2. Choose visuals for {{BUSINESS_QUESTIONS}}.
3. Connect slicers and PivotTables.
4. Show update date and total check.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet plan, visual list, settings, notes.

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
Construire une page de suivi qui se met à jour en un clic.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Sépare quatre feuilles : données, calculs, tableau de bord, notice.
2. Choisis les visuels pour {{BUSINESS_QUESTIONS}}.
3. Relie segments et tableaux croisés.
4. Affiche date de mise à jour et contrôle de total.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan des feuilles, liste des visuels, réglages, notice.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet plan, visual list, settings, notes.

**FR.** Plan des feuilles, liste des visuels, réglages, notice.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Banner: "Data as of 2025-12-31, check: OK". If it is red, you do not present.

**FR.** Bandeau : « Données au 31/12/2025, contrôle : OK ». S'il est rouge, on ne présente pas.

## VALIDATION · VALIDATION

**EN.** Add a test row, refresh: it appears everywhere.

**FR.** Ajoutez une ligne test, actualisez : elle apparaît partout.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Mixing calculations and presentation on one sheet.
- Freezing the source range.

**FR**

- Mettre calculs et présentation sur la même feuille.
- Figer la plage source.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An Excel dashboard read by more than ten people should be in Power BI.
>
> **FR.** Un tableau de bord Excel consulté par plus de dix personnes devrait être dans Power BI.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-086](GR-XLS-086.md) · Create Excel charts that update themselves · Créer des graphiques Excel qui se mettent à jour
- [GR-XPB-006](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-006.md) · Migrate PivotTables to Power BI · Migrer des tableaux croisés vers Power BI
- [GR-HRM-006](../../11-Human-Resources/prompts/GR-HRM-006.md) · Build an HR dashboard · Construire un tableau de bord social

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
