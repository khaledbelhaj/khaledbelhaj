# GR-XPB-032 · Uncover a workbook's hidden rules

### Repérer les règles cachées d'un classeur

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-032)

| Field | Value |
|---|---|
| **ID** | GR-XPB-032 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Discover manual corrections and exceptions before migrating.

**FR.** Découvrir les corrections manuelles et exceptions avant de migrer.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{WORKBOOK_DESCRIPTION}}` | Workbook description | Description du classeur | 14 sheets, annual budget, 3 authors · 14 feuilles, budget annuel, 3 auteurs |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Discover manual corrections and exceptions before migrating.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Workbook description: {{WORKBOOK_DESCRIPTION}}

# Method
1. Look for constants, specially treated rows, comments and meaningful colours.
2. Phrase each discovery as a possible business rule.
3. Prepare the question for the owner.
4. Sort: keep, fix, forget.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of cell, finding, assumed rule, question.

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
Découvrir les corrections manuelles et exceptions avant de migrer.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Description du classeur : {{WORKBOOK_DESCRIPTION}}

# Méthode
1. Cherche constantes, lignes traitées à part, commentaires et couleurs porteuses de sens.
2. Formule chaque découverte en règle métier possible.
3. Prépare la question pour le propriétaire.
4. Classe : à reprendre, à corriger, à oublier.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau cellule, constat, règle supposée, question.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of cell, finding, assumed rule, question.

**FR.** Tableau cellule, constat, règle supposée, question.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=SUM(D2:D40)-1250`: what does 1,250 stand for? A 2022 provision never removed?

**FR.** `=SOMME(D2:D40)-1250` : que représente 1 250 ? Une provision de 2022 jamais retirée ?

## VALIDATION · VALIDATION

**EN.** The owner confirms or rejects each rule.

**FR.** Le propriétaire confirme ou rejette chaque règle.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Migrating constants without asking.
- Removing an exception that is still active.

**FR**

- Migrer les constantes sans demander.
- Supprimer une exception encore active.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Yellow cells tell the company's story. Ask what yellow means.
>
> **FR.** Les cellules jaunes racontent l'histoire de l'entreprise. Demandez ce que veut dire le jaune.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-069](../../04-Excel/prompts/GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe
- [GR-AGT-003](../../16-AI-Agents/prompts/GR-AGT-003.md) · Excel auditor agent · Agent auditeur de classeurs Excel
- [GR-BIN-005](../../23-Business-Intelligence/prompts/GR-BIN-005.md) · Build a data quality plan · Construire un plan de qualité des données

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
