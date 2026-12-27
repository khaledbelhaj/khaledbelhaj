# GR-XPB-022 · Explain Power BI to an Excel expert

### Expliquer Power BI à un expert Excel

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-022)

| Field | Value |
|---|---|
| **ID** | GR-XPB-022 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Trainer, Microsoft 365 user, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Connect what the user masters with new concepts.

**FR.** Faire le lien entre ce que l'utilisateur maîtrise et les notions nouvelles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SKILL_LEVEL}}` | Level | Niveau | Beginner · Débutant |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Connect what the user masters with new concepts.

# Data supplied
- Level: {{SKILL_LEVEL}}
- Excel formulas: {{EXCEL_FORMULAS}}

# Method
1. Start from three formulas in {{EXCEL_FORMULAS}} the person uses.
2. Show the equivalent and what changes in thinking.
3. Say frankly what Excel does better.
4. Suggest a first twenty-minute exercise.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of Excel, Power BI, difference; exercise.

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
Faire le lien entre ce que l'utilisateur maîtrise et les notions nouvelles.

# Données fournies
- Niveau : {{SKILL_LEVEL}}
- Formules Excel : {{EXCEL_FORMULAS}}

# Méthode
1. Pars de trois formules de {{EXCEL_FORMULAS}} que la personne utilise.
2. Montre l'équivalent et ce qui change dans la manière de penser.
3. Dis franchement ce qu'Excel fait mieux.
4. Propose un premier exercice de vingt minutes.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau Excel, Power BI, différence ; exercice.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of Excel, Power BI, difference; exercise.

**FR.** Tableau Excel, Power BI, différence ; exercice.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Cell: an address. Measure: a question asked to all filters at once.

**FR.** Cellule : une adresse. Mesure : une question posée à tous les filtres à la fois.

## VALIDATION · VALIDATION

**EN.** The person explains filter context in turn.

**FR.** La personne explique à son tour la notion de contexte de filtre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting with CALCULATE.
- Running Excel down.

**FR**

- Commencer par CALCULATE.
- Dénigrer Excel.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask the Excel expert to check your figures. They will become your best ally.
>
> **FR.** Demandez à l'expert Excel de vérifier vos chiffres. Il deviendra votre meilleur allié.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-026](GR-XPB-026.md) · Decide what stays in Excel · Décider ce qui reste dans Excel
- [GR-XPB-016](GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
