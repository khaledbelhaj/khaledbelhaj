# GR-XPB-005 · Automate the consolidation of 100 files

### Automatiser la consolidation de 100 fichiers

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-005)

| Field | Value |
|---|---|
| **ID** | GR-XPB-005 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Load about a hundred workbooks while checking missing and rejected ones.

**FR.** Charger une centaine de classeurs avec contrôle des absents et des rejets.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FOLDER_SOURCE}}` | Source folder | Dossier source | SharePoint, folder Sales/Inbox · SharePoint, dossier Ventes/Entrant |
| `{{FILE_VARIATIONS}}` | File variations | Variantes de fichiers | Two branches add a "Note" column · Deux agences ajoutent une colonne « Note » |
| `{{EXPECTED_FILES}}` | Expected files | Fichiers attendus | 12 files, one per branch, on the 3rd · 12 fichiers, un par agence, le 3 du mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Load about a hundred workbooks while checking missing and rejected ones.

# Data supplied
- Source folder: {{FOLDER_SOURCE}}
- File variations: {{FILE_VARIATIONS}}
- Expected files: {{EXPECTED_FILES}}

# Method
1. Define expected name, location and structure.
2. Write the consolidation query tolerant to {{FILE_VARIATIONS}}.
3. Compare with {{EXPECTED_FILES}} to list missing ones.
4. Suggest incremental refresh or a staging database if volume requires it.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
M code, control page, drop-off rule, switch threshold.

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
Charger une centaine de classeurs avec contrôle des absents et des rejets.

# Données fournies
- Dossier source : {{FOLDER_SOURCE}}
- Variantes de fichiers : {{FILE_VARIATIONS}}
- Fichiers attendus : {{EXPECTED_FILES}}

# Méthode
1. Définis nom, emplacement et structure attendus.
2. Écris la requête de consolidation tolérante à {{FILE_VARIATIONS}}.
3. Compare à {{EXPECTED_FILES}} pour lister les absents.
4. Propose actualisation incrémentielle ou base intermédiaire si le volume l'exige.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code M, page de contrôle, règle de dépôt, seuil de bascule.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** M code, control page, drop-off rule, switch threshold.

**FR.** Code M, page de contrôle, règle de dépôt, seuil de bascule.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 100 expected, 97 loaded, 2 missing (sites 14 and 61), 1 rejected (no "Amount" column).

**FR.** 100 attendus, 97 chargés, 2 absents (sites 14 et 61), 1 rejeté (colonne « Montant » absente).

## VALIDATION · VALIDATION

**EN.** Loaded + missing + rejected = expected.

**FR.** Chargés + absents + rejetés = attendus.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Discovering the missing file in the meeting.
- Also loading "Copy of site14.xlsx".

**FR**

- Découvrir l'absent en réunion.
- Charger aussi « Copie de site14.xlsx ».

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Publish the missing list on page 1. Next month there will be none.
>
> **FR.** Publiez la liste des absents en page 1. Le mois suivant, il n'y en aura plus.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-044](GR-XPB-044.md) · Automate the collection of Excel files · Automatiser la collecte de fichiers Excel
- [GR-PQ-002](../../05-Power-Query/prompts/GR-PQ-002.md) · Consolidate a folder of inconsistent Excel files · Consolider un dossier de fichiers Excel hétérogènes
- [GR-PQ-016](../../05-Power-Query/prompts/GR-PQ-016.md) · Set up incremental refresh · Mettre en place une actualisation incrémentielle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
