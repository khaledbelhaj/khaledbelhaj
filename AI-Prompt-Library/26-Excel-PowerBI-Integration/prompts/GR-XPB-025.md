# GR-XPB-025 · Centralise mapping tables

### Centraliser des tables de correspondance

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-025)

| Field | Value |
|---|---|
| **ID** | GR-XPB-025 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Take mappings out of formulas and hand them to the business.

**FR.** Sortir les correspondances des formules pour les confier au métier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{MAPPING_RULES}}` | Mapping rules | Règles de correspondance | 607000 and 608000 = Purchases · 607000 et 608000 = Achats |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Take mappings out of formulas and hand them to the business.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Mapping rules: {{MAPPING_RULES}}

# Method
1. Find hidden mappings in {{EXCEL_FORMULAS}}.
2. Build the table: code, label, group, start date, end date.
3. Add a check for unassigned codes.
4. Name an owner and a change procedure.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Template table, check query, procedure.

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
Sortir les correspondances des formules pour les confier au métier.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Règles de correspondance : {{MAPPING_RULES}}

# Méthode
1. Repère dans {{EXCEL_FORMULAS}} les correspondances cachées.
2. Construis la table : code, libellé, groupe, date de début, date de fin.
3. Ajoute le contrôle des codes non affectés.
4. Désigne propriétaire et procédure de changement.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table type, requête de contrôle, procédure.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Template table, check query, procedure.

**FR.** Table type, requête de contrôle, procédure.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=IF(LEFT(A2,2)="60","Purchases",...)` becomes 14 rows that accounting can edit.

**FR.** `=SI(GAUCHE(A2;2)="60";"Achats";...)` devient 14 lignes modifiables par la comptabilité.

## VALIDATION · VALIDATION

**EN.** An invented code appears in "to be assigned".

**FR.** Un code inventé apparaît dans « à affecter ».

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Leaving two diverging tables.
- Changing the past by editing one row.

**FR**

- Laisser deux tables divergentes.
- Modifier le passé en changeant une ligne.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An end date avoids rewriting history at every reorganisation.
>
> **FR.** Une date de fin évite de réécrire l'histoire à chaque réorganisation.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-018](../../05-Power-Query/prompts/GR-PQ-018.md) · Build a clean dimension from a dirty column · Créer une dimension propre à partir d'une colonne sale
- [GR-XLS-079](../../04-Excel/prompts/GR-XLS-079.md) · Translate formulas between French and English · Traduire des formules entre français et anglais
- [GR-GEN-009](../../01-General-AI/prompts/GR-GEN-009.md) · Write a usable procedure · Rédiger une procédure applicable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
