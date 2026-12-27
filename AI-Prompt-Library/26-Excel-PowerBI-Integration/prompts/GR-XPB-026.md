# GR-XPB-026 · Decide what stays in Excel

### Décider ce qui reste dans Excel

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-026)

| Field | Value |
|---|---|
| **ID** | GR-XPB-026 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Split uses between Excel and Power BI without dogma.

**FR.** Répartir les usages entre Excel et Power BI sans dogme.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{WORKBOOK_INVENTORY}}` | Workbook inventory | Inventaire des classeurs | file;author;size;use · fichier;auteur;taille;usage |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Split uses between Excel and Power BI without dogma.

# Data supplied
- Workbook inventory: {{WORKBOOK_INVENTORY}}
- User profiles: {{USER_PROFILES}}

# Method
1. Classify {{WORKBOOK_INVENTORY}}: input, simulation, one-off analysis, recurring report, database.
2. Recommend keep, connect, migrate or delete.
3. Size risk and effort.
4. Suggest the first three migrations.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of workbook, use, decision, reason, priority.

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
Répartir les usages entre Excel et Power BI sans dogme.

# Données fournies
- Inventaire des classeurs : {{WORKBOOK_INVENTORY}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Classe {{WORKBOOK_INVENTORY}} : saisie, simulation, analyse ponctuelle, reporting récurrent, base de données.
2. Recommande rester, connecter, migrer ou supprimer.
3. Chiffre risque et effort.
4. Propose les trois premières migrations.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau classeur, usage, décision, raison, priorité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of workbook, use, decision, reason, priority.

**FR.** Tableau classeur, usage, décision, raison, priorité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Loan simulation: keep. Monthly sales for 12 branches: migrate. Customer list in 9 versions: delete 8.

**FR.** Simulation de prêt : rester. Ventes mensuelles de 12 agences : migrer. Liste de clients en 9 versions : supprimer 8.

## VALIDATION · VALIDATION

**EN.** Every "keep" has a reason other than habit.

**FR.** Chaque « rester » a une raison autre que l'habitude.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Migrating everything on principle.
- Leaving critical workbooks out of scope.

**FR**

- Tout migrer par principe.
- Laisser les classeurs critiques hors du périmètre.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Excel is an excellent notepad and a poor database.
>
> **FR.** Excel est un excellent brouillon et une mauvaise base de données.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-022](GR-XPB-022.md) · Explain Power BI to an Excel expert · Expliquer Power BI à un expert Excel
- [GR-XPB-004](GR-XPB-004.md) · Turn a monthly Excel report into a Power BI report · Faire d'un reporting mensuel Excel un rapport Power BI
- [GR-XLS-069](../../04-Excel/prompts/GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
