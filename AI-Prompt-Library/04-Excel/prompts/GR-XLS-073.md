# GR-XLS-073 · Document a workbook for a successor

### Documenter un classeur pour un successeur

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-073)

| Field | Value |
|---|---|
| **ID** | GR-XLS-073 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Write the note that lets someone else use the file.

**FR.** Écrire la notice qui permet à quelqu'un d'autre d'utiliser le fichier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{WORKBOOK_DESCRIPTION}}` | Workbook description | Description du classeur | 14 sheets, annual budget, 3 authors · 14 feuilles, budget annuel, 3 auteurs |
| `{{MANUAL_STEPS}}` | Manual steps | Étapes manuelles | Copy 12 files, fix the dates · Copier 12 fichiers, corriger les dates |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write the note that lets someone else use the file.

# Data supplied
- Workbook description: {{WORKBOOK_DESCRIPTION}}
- Manual steps: {{MANUAL_STEPS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Describe purpose, audience, frequency and sources.
2. Explain each sheet in one line.
3. Write the monthly procedure from {{MANUAL_STEPS}}.
4. List checks, traps and contacts.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page note to paste in a "Read me" sheet.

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
Écrire la notice qui permet à quelqu'un d'autre d'utiliser le fichier.

# Données fournies
- Description du classeur : {{WORKBOOK_DESCRIPTION}}
- Étapes manuelles : {{MANUAL_STEPS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Décris but, public, fréquence et sources.
2. Explique chaque feuille en une ligne.
3. Rédige la procédure mensuelle à partir de {{MANUAL_STEPS}}.
4. Liste contrôles, pièges et contacts.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Notice d'une page à coller dans une feuille « Lisez-moi ».

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page note to paste in a "Read me" sheet.

**FR.** Notice d'une page à coller dans une feuille « Lisez-moi ».

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Trap: "In January, copy the Rates sheet before refreshing, otherwise last year is overwritten."

**FR.** Piège : « En janvier, copier la feuille Taux avant d'actualiser, sinon l'année précédente est écrasée. »

## VALIDATION · VALIDATION

**EN.** Someone else runs next month with the note alone.

**FR.** Une autre personne réalise le mois suivant avec la seule notice.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Documenting formulas and forgetting the procedure.
- Leaving the note in another file.

**FR**

- Documenter les formules et oublier la procédure.
- Laisser la notice dans un autre fichier.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Let the learner write the note. They see what you no longer see.
>
> **FR.** Faites écrire la notice par celui qui apprend. Il voit ce que vous ne voyez plus.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-009](../../01-General-AI/prompts/GR-GEN-009.md) · Write a usable procedure · Rédiger une procédure applicable
- [GR-PAU-010](../../18-Power-Automate/prompts/GR-PAU-010.md) · Document a flow for maintenance · Documenter un flux pour sa maintenance
- [GR-PQ-015](../../05-Power-Query/prompts/GR-PQ-015.md) · Explain an inherited M query · Expliquer une requête M héritée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
