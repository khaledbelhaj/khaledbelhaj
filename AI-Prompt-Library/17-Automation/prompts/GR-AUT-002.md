# GR-AUT-002 · Debug a VBA macro

### Déboguer une macro VBA

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-002)

| Field | Value |
|---|---|
| **ID** | GR-AUT-002 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find the cause of a VBA error and fix it without rewriting everything.

**FR.** Trouver la cause d'une erreur VBA et la corriger sans tout réécrire.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VBA_CODE}}` | VBA code | Code VBA | Sub Import() ... End Sub · Sub Import() ... End Sub |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find the cause of a VBA error and fix it without rewriting everything.

# Data supplied
- VBA code: {{VBA_CODE}}
- Error message: {{ERROR_MESSAGE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Explain {{ERROR_MESSAGE}} and the line concerned.
2. Search {{VBA_CODE}} for undeclared variables, implicit sheet references and empty ranges.
3. Give the minimal fix.
4. Show where to set a breakpoint and what to watch.

# Rules
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Cause, corrected line, check, optional improvements.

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
Trouver la cause d'une erreur VBA et la corriger sans tout réécrire.

# Données fournies
- Code VBA : {{VBA_CODE}}
- Message d'erreur : {{ERROR_MESSAGE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Explique {{ERROR_MESSAGE}} et la ligne concernée.
2. Cherche dans {{VBA_CODE}} variables non déclarées, références de feuille implicites, plages vides.
3. Donne la correction minimale.
4. Montre où placer un point d'arrêt et quoi observer.

# Règles
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cause, ligne corrigée, vérification, améliorations facultatives.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Cause, corrected line, check, optional improvements.

**FR.** Cause, ligne corrigée, vérification, améliorations facultatives.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Error 9: `Worksheets("January")` no longer exists, the sheet is named "January " with a space.

**FR.** Erreur 9 : `Worksheets("Janvier")` n'existe plus, la feuille s'appelle « Janvier  » avec une espace.

## VALIDATION · VALIDATION

**EN.** Run again with another workbook active: the macro must target the right file.

**FR.** Relancez depuis un autre classeur actif : la macro doit viser le bon fichier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Adding On Error Resume Next everywhere.
- Fixing three things at once.

**FR**

- Ajouter On Error Resume Next partout.
- Corriger trois choses à la fois.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** `ThisWorkbook` instead of `ActiveWorkbook`: one word, and many accidents disappear.
>
> **FR.** `ThisWorkbook` au lieu d'`ActiveWorkbook` : un mot, et la moitié des accidents disparaît.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-003](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-003.md) · Convert a VBA macro to Power Query · Convertir une macro VBA en Power Query
- [GR-AUT-001](GR-AUT-001.md) · Write a safe, commented VBA macro · Écrire une macro VBA sûre et commentée
- [GR-DAX-002](../../06-DAX/prompts/GR-DAX-002.md) · Fix a DAX measure that returns an error · Corriger une mesure DAX qui renvoie une erreur

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
