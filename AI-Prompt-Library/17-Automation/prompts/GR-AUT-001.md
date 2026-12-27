# GR-AUT-001 · Write a safe, commented VBA macro

### Écrire une macro VBA sûre et commentée

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-001)

| Field | Value |
|---|---|
| **ID** | GR-AUT-001 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Automate an Excel task with a macro that warns, checks and stops cleanly.

**FR.** Automatiser une tâche Excel avec une macro qui prévient, contrôle et s'arrête proprement.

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
Automate an Excel task with a macro that warns, checks and stops cleanly.

# Data supplied
- Manual steps: {{MANUAL_STEPS}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Restate {{MANUAL_STEPS}} as steps and confirm what will change.
2. Write the macro with Option Explicit, without Select or Activate.
3. Add error handling and settings restoration.
4. Give the test on a copy.

# Rules
- Never delete or send anything without a confirmation prompt in the macro.
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Summary, commented code, installation, tests, rollback.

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
Automatiser une tâche Excel avec une macro qui prévient, contrôle et s'arrête proprement.

# Données fournies
- Étapes manuelles : {{MANUAL_STEPS}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Reformule {{MANUAL_STEPS}} en étapes et confirme ce qui sera modifié.
2. Écris la macro avec Option Explicit, sans Select ni Activate.
3. Ajoute gestion d'erreur et rétablissement des réglages.
4. Donne le test sur une copie.

# Règles
- Ne supprime ni n'envoie rien sans demande de confirmation dans la macro.
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Résumé, code commenté, installation, tests, annulation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Summary, commented code, installation, tests, rollback.

**FR.** Résumé, code commenté, installation, tests, annulation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `If MsgBox("Archive " & n & " rows?", vbYesNo) <> vbYes Then Exit Sub` before any write.

**FR.** `If MsgBox("Archiver " & n & " lignes ?", vbYesNo) <> vbYes Then Exit Sub` avant toute écriture.

## VALIDATION · VALIDATION

**EN.** Run step by step (F8) on three rows.

**FR.** Exécutez en pas à pas (F8) sur trois lignes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Running on the original: a macro cannot be undone with Ctrl+Z.
- Copying code you do not understand.

**FR**

- Exécuter sur l'original : une macro ne s'annule pas avec Ctrl+Z.
- Copier un code non compris.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Always ask for the "undo" button: a dated copy before running.
>
> **FR.** Demandez toujours le bouton « annuler » : une copie datée avant exécution.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-003](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-003.md) · Convert a VBA macro to Power Query · Convertir une macro VBA en Power Query
- [GR-AUT-002](GR-AUT-002.md) · Debug a VBA macro · Déboguer une macro VBA
- [GR-SQL-012](../../07-SQL/prompts/GR-SQL-012.md) · Make an update query safe · Sécuriser une requête de modification

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
