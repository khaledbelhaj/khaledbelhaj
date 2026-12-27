# GR-AUT-006 · Convert a macro into an Office Script

### Convertir une macro en Office Script

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-006)

| Field | Value |
|---|---|
| **ID** | GR-AUT-006 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Move a macro from desktop to web, flagging what cannot move.

**FR.** Faire passer une macro du poste au web, en signalant ce qui ne passe pas.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VBA_CODE}}` | VBA code | Code VBA | Sub Import() ... End Sub · Sub Import() ... End Sub |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move a macro from desktop to web, flagging what cannot move.

# Data supplied
- VBA code: {{VBA_CODE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Describe what {{VBA_CODE}} does, block by block.
2. Mark each block: portable, to adapt, impossible.
3. Write the Office Script for possible blocks.
4. Suggest a solution for the others.

# Rules
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Porting table, script, replacements.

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
Faire passer une macro du poste au web, en signalant ce qui ne passe pas.

# Données fournies
- Code VBA : {{VBA_CODE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Décris ce que fait {{VBA_CODE}}, bloc par bloc.
2. Marque chaque bloc : transposable, à adapter, impossible.
3. Écris l'Office Script des blocs possibles.
4. Propose une solution pour les autres.

# Règles
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de portage, script, solutions de remplacement.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Porting table, script, replacements.

**FR.** Tableau de portage, script, solutions de remplacement.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** InputBox dialog: impossible. Replace it with a parameter of the main function.

**FR.** Boîte de dialogue InputBox : impossible. Remplacer par un paramètre de la fonction main.

## VALIDATION · VALIDATION

**EN.** Same input, same output for both versions.

**FR.** Même entrée, même sortie pour les deux versions.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Translating line by line.
- Forgetting workbook events, which do not exist.

**FR**

- Traduire ligne à ligne.
- Oublier les événements de classeur, qui n'existent pas.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Use the chance to delete. A ten-year-old macro always contains a useless block.
>
> **FR.** Profitez-en pour supprimer. Une macro de dix ans contient toujours un bloc inutile.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-004](GR-AUT-004.md) · Write an Office Script for Excel on the web · Écrire un Office Script pour Excel sur le web
- [GR-XPB-003](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-003.md) · Convert a VBA macro to Power Query · Convertir une macro VBA en Power Query
- [GR-ADV-005](../../27-Advanced-Use-Cases/prompts/GR-ADV-005.md) · Write a reproducible Python analysis script · Écrire un script Python reproductible d'analyse

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
