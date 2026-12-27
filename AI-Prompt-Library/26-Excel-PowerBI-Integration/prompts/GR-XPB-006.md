# GR-XPB-006 · Migrate PivotTables to Power BI

### Migrer des tableaux croisés vers Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-006)

| Field | Value |
|---|---|
| **ID** | GR-XPB-006 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Reproduce the usefulness of a PivotTable with the right visuals and measures.

**FR.** Reproduire l'utilité d'un tableau croisé avec les bons visuels et mesures.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PIVOT_DESCRIPTION}}` | Pivot description | Description du tableau croisé | Rows: region, columns: month, values: sum · Lignes : région, colonnes : mois, valeurs : somme |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Reproduce the usefulness of a PivotTable with the right visuals and measures.

# Data supplied
- Pivot description: {{PIVOT_DESCRIPTION}}
- Model schema: {{MODEL_SCHEMA}}

# Method
1. List fields, aggregations, % displays and filters in {{PIVOT_DESCRIPTION}}.
2. Replace each implicit aggregation with an explicit measure.
3. Choose matrix, chart or "Analyze in Excel".
4. Flag expected total differences.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mapping table, measures, visual choice.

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
Reproduire l'utilité d'un tableau croisé avec les bons visuels et mesures.

# Données fournies
- Description du tableau croisé : {{PIVOT_DESCRIPTION}}
- Schéma du modèle : {{MODEL_SCHEMA}}

# Méthode
1. Relève champs, agrégations, affichages en % et filtres de {{PIVOT_DESCRIPTION}}.
2. Remplace chaque agrégation implicite par une mesure explicite.
3. Choisis matrice, graphique ou « Analyser dans Excel ».
4. Signale les différences de total attendues.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de correspondance, mesures, choix du visuel.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mapping table, measures, visual choice.

**FR.** Tableau de correspondance, mesures, choix du visuel.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "% of row total": `DIVIDE([Sales], CALCULATE([Sales], ALLSELECTED(Products[category])))`.

**FR.** « % du total de la ligne » : `DIVIDE([Sales], CALCULATE([Sales], ALLSELECTED(Products[category])))`.

## VALIDATION · VALIDATION

**EN.** Same filter, same cell, same value.

**FR.** Même filtre, même cellule, même valeur.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Copying twelve PivotTables into twelve matrices.
- Forgetting hidden calculated fields.

**FR**

- Recopier douze tableaux croisés en douze matrices.
- Oublier les champs calculés cachés.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep "Analyze in Excel" for explorers. Forcing them to change will drive them away.
>
> **FR.** Gardez « Analyser dans Excel » pour les explorateurs. Les forcer à changer les fera partir.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-016](GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot
- [GR-XLS-067](../../04-Excel/prompts/GR-XLS-067.md) · Create a refreshable Excel dashboard · Créer un tableau de bord Excel actualisable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
