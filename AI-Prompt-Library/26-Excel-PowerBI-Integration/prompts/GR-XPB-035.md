# GR-XPB-035 · Version files and rules

### Versionner les fichiers et les règles

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-035)

| Field | Value |
|---|---|
| **ID** | GR-XPB-035 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Know which version of data and rules produced a figure.

**FR.** Savoir quelle version de données et de règles a produit un chiffre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{CURRENT_PRACTICES}}` | Current practices | Pratiques actuelles | Everyone keeps their own file version · Chacun garde sa version du fichier |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know which version of data and rules produced a figure.

# Data supplied
- Report inventory: {{REPORT_INVENTORY}}
- Current practices: {{CURRENT_PRACTICES}}

# Method
1. List possible version mix-ups.
2. Suggest naming, change log and data date.
3. Write how to show the version in Excel and Power BI.
4. Plan how to freeze a published figure.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rules, sample log, display example.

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
Savoir quelle version de données et de règles a produit un chiffre.

# Données fournies
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Pratiques actuelles : {{CURRENT_PRACTICES}}

# Méthode
1. Relève les confusions de version possibles.
2. Propose nommage, journal des changements et date de données.
3. Écris comment afficher la version dans Excel et Power BI.
4. Prévois le gel d'un chiffre publié.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Règles, journal type, exemple d'affichage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rules, sample log, display example.

**FR.** Règles, journal type, exemple d'affichage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Data as of 2026-01-05, rules v2.3" at the foot of each page.

**FR.** « Données du 05/01/2026, règles v2.3 » au pied de chaque page.

## VALIDATION · VALIDATION

**EN.** Find within five minutes the figure presented three months ago.

**FR.** Retrouvez en cinq minutes le chiffre présenté il y a trois mois.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- "final_v3_OK_good.xlsx".
- Recalculating the past without saying so.

**FR**

- « final_v3_OK_bon.xlsx ».
- Recalculer le passé sans le dire.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Freeze a copy of the board's figures. You will need it on the day of disagreement.
>
> **FR.** Gelez une copie des chiffres du comité. Vous en aurez besoin le jour du désaccord.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-003](../../18-Power-Automate/prompts/GR-PAU-003.md) · Process files dropped in a folder · Traiter les fichiers déposés dans un dossier
- [GR-AUT-010](../../17-Automation/prompts/GR-AUT-010.md) · Write a Python script to process files · Écrire un script Python pour traiter des fichiers
- [GR-AUT-007](../../17-Automation/prompts/GR-AUT-007.md) · Automate report generation per customer · Automatiser la génération de rapports par client

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
