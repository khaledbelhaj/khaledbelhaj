# GR-XPB-002 · Convert Excel formulas to DAX

### Convertir des formules Excel en DAX

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-002)

| Field | Value |
|---|---|
| **ID** | GR-XPB-002 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Translate cell logic into measures, explaining what changes in nature.

**FR.** Traduire une logique de cellules en mesures, en expliquant ce qui change de nature.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Translate cell logic into measures, explaining what changes in nature.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Model schema: {{MODEL_SCHEMA}}

# Method
1. Explain each formula's purpose without mentioning cells.
2. Decide between measure, column or Power Query step.
3. Write the DAX using {{MODEL_SCHEMA}}.
4. Give a three-value test for each conversion.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of formula, meaning, place, code, test.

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
Traduire une logique de cellules en mesures, en expliquant ce qui change de nature.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Schéma du modèle : {{MODEL_SCHEMA}}

# Méthode
1. Explique le but de chaque formule sans parler de cellules.
2. Décide mesure, colonne ou étape Power Query.
3. Écris le DAX avec {{MODEL_SCHEMA}}.
4. Donne un test à trois valeurs pour chaque conversion.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau formule, sens, emplacement, code, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of formula, meaning, place, code, test.

**FR.** Tableau formule, sens, emplacement, code, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=SUMIFS(F:F,C:C,"North",B:B,2025)` becomes `[Sales]`: region and year come from filters, no longer from the formula.

**FR.** `=SOMME.SI.ENS(F:F;C:C;"North";B:B;2025)` devient `[Sales]` : région et année viennent des filtres, plus de la formule.

## VALIDATION · VALIDATION

**EN.** Three filter combinations give the Excel values.

**FR.** Trois combinaisons de filtres donnent les valeurs d'Excel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing one measure per cell.
- Translating VLOOKUP to LOOKUPVALUE when a relationship is enough.

**FR**

- Écrire une mesure par cellule.
- Traduire RECHERCHEV en LOOKUPVALUE alors qu'une relation suffit.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Fifty SUMIFS often become a single measure. That is a good sign.
>
> **FR.** Cinquante SOMME.SI.ENS deviennent souvent une seule mesure. C'est bon signe.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX
- [GR-DAX-030](../../06-DAX/prompts/GR-DAX-030.md) · Convert measures into reusable DAX functions · Convertir des mesures en fonctions DAX réutilisables
- [GR-DAX-002](../../06-DAX/prompts/GR-DAX-002.md) · Fix a DAX measure that returns an error · Corriger une mesure DAX qui renvoie une erreur

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
