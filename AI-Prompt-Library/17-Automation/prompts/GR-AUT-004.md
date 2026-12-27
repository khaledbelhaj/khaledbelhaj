# GR-AUT-004 · Write an Office Script for Excel on the web

### Écrire un Office Script pour Excel sur le web

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-004)

| Field | Value |
|---|---|
| **ID** | GR-AUT-004 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Automate a task in Excel on the web, ready to be run by Power Automate.

**FR.** Automatiser une tâche dans Excel sur le web, prête à être lancée par Power Automate.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MANUAL_STEPS}}` | Manual steps | Étapes manuelles | Copy 12 files, fix the dates · Copier 12 fichiers, corriger les dates |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Automate a task in Excel on the web, ready to be run by Power Automate.

# Data supplied
- Manual steps: {{MANUAL_STEPS}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check that the task is possible in Office Scripts.
2. Write the main function with explicit types.
3. Check that the table and columns exist.
4. Return a result that a flow can use.

# Rules
- Recall that availability depends on the Microsoft 365 licence and the administrator.
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Commented script, sample output, test, limits.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es développeur bureautique prudent, qui teste sur une copie.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Automatiser une tâche dans Excel sur le web, prête à être lancée par Power Automate.

# Données fournies
- Étapes manuelles : {{MANUAL_STEPS}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie que la tâche est possible en Office Scripts.
2. Écris la fonction main avec types explicites.
3. Contrôle l'existence du tableau et des colonnes.
4. Renvoie un résultat utilisable par un flux.

# Règles
- Rappelle que la disponibilité dépend de la licence Microsoft 365 et de l'administrateur.
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Script commenté, exemple de sortie, test, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Commented script, sample output, test, limits.

**FR.** Script commenté, exemple de sortie, test, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `function main(workbook: ExcelScript.Workbook): number { const t = workbook.getTable("Orders"); if (!t) throw new Error("Table Orders missing"); return t.getRowCount(); }`

**FR.** `function main(workbook: ExcelScript.Workbook): number { const t = workbook.getTable("Orders"); if (!t) throw new Error("Table Orders missing"); return t.getRowCount(); }`

## VALIDATION · VALIDATION

**EN.** Run it on a workbook without the table: the error must be clear.

**FR.** Lancez-le sur un classeur sans le tableau : l'erreur doit être claire.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading cells one by one in a loop.
- Depending on the active sheet.

**FR**

- Lire les cellules une à une dans une boucle.
- Dépendre de la feuille active.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Always return the number of processed rows. The flow will know if something is off.
>
> **FR.** Renvoyez toujours un nombre de lignes traitées. Le flux saura si quelque chose cloche.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-006](GR-AUT-006.md) · Convert a macro into an Office Script · Convertir une macro en Office Script
- [GR-AUT-005](GR-AUT-005.md) · Choose between VBA, Power Query, Office Scripts and Power Automate · Choisir entre VBA, Power Query, Office Scripts et Power Automate
- [GR-ADV-005](../../27-Advanced-Use-Cases/prompts/GR-ADV-005.md) · Write a reproducible Python analysis script · Écrire un script Python reproductible d'analyse

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
