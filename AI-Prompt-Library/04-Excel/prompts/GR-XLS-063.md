# GR-XLS-063 · Replace a monthly copy-paste with Power Query

### Remplacer un copier-coller mensuel par Power Query

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-063)

| Field | Value |
|---|---|
| **ID** | GR-XLS-063 |
| **CATEGORY** | Excel · Power Query in Excel |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Turn a repeated manual task into a refreshable query.

**FR.** Transformer un traitement manuel répété en requête actualisable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MANUAL_STEPS}}` | Manual steps | Étapes manuelles | Copy 12 files, fix the dates · Copier 12 fichiers, corriger les dates |
| `{{SOURCE_TYPE}}` | Source type | Type de source | SharePoint folder of Excel files · Dossier SharePoint de fichiers Excel |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn a repeated manual task into a refreshable query.

# Data supplied
- Manual steps: {{MANUAL_STEPS}}
- Source type: {{SOURCE_TYPE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Turn each action in {{MANUAL_STEPS}} into a Power Query step.
2. Flag actions that need human judgement.
3. Give the menu path, then the M code for {{SOURCE_TYPE}}.
4. Plan the check to look at after each refresh.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of action, step, menu; M code; check.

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
Transformer un traitement manuel répété en requête actualisable.

# Données fournies
- Étapes manuelles : {{MANUAL_STEPS}}
- Type de source : {{SOURCE_TYPE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis chaque geste de {{MANUAL_STEPS}} en étape Power Query.
2. Signale les gestes qui relèvent d'un jugement humain.
3. Donne le chemin de menu, puis le code M pour {{SOURCE_TYPE}}.
4. Prévois le contrôle à regarder après chaque actualisation.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau geste, étape, menu ; code M ; contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of action, step, menu; M code; check.

**FR.** Tableau geste, étape, menu ; code M ; contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Delete the first 3 rows": `Table.Skip(Source, 3)`. "Check that the total looks right" stays human.

**FR.** « Supprimer les 3 premières lignes » : `Table.Skip(Source, 3)`. « Vérifier si le total semble bon » reste humain.

## VALIDATION · VALIDATION

**EN.** Replay last month and compare with the hand-made file.

**FR.** Rejouez le mois dernier et comparez au fichier fait à la main.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Automating a process nobody understands.
- Editing the loaded table instead of the query.

**FR**

- Automatiser un processus que personne ne comprend.
- Modifier la table chargée au lieu de la requête.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Run one month twice, manual and automatic. That is how trust is bought.
>
> **FR.** Gardez un mois en double, manuel et automatique. La confiance s'achète ainsi.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-068](GR-XLS-068.md) · Diagnose a failing Excel query · Diagnostiquer une requête Excel qui échoue
- [GR-PQ-001](../../05-Power-Query/prompts/GR-PQ-001.md) · Clean an imported table step by step · Nettoyer une table importée étape par étape
- [GR-XPB-003](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-003.md) · Convert a VBA macro to Power Query · Convertir une macro VBA en Power Query

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
