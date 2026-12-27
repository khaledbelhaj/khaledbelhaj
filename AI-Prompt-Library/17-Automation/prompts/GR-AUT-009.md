# GR-AUT-009 · Map a reporting process to automate

### Cartographier un processus de reporting à automatiser

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-009)

| Field | Value |
|---|---|
| **ID** | GR-AUT-009 |
| **CATEGORY** | Excel Automation · Reporting processes |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Digital transformation, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Decide what to automate, simplify or drop in a recurring report.

**FR.** Décider quoi automatiser, simplifier ou supprimer dans un reporting récurrent.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MANUAL_STEPS}}` | Manual steps | Étapes manuelles | Copy 12 files, fix the dates · Copier 12 fichiers, corriger les dates |
| `{{TIME_SPENT}}` | Time spent | Temps passé | 6 hours a month · 6 heures par mois |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide what to automate, simplify or drop in a recurring report.

# Data supplied
- Manual steps: {{MANUAL_STEPS}}
- Time spent: {{TIME_SPENT}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Describe each step: input, action, output, time from {{TIME_SPENT}}.
2. Mark waiting, re-typing and checks.
3. Suggest drop, simplify, automate, keep human.
4. Rank gains and start with the safest.

# Rules
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mermaid diagram, table of step, time, decision; first batch.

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
Décider quoi automatiser, simplifier ou supprimer dans un reporting récurrent.

# Données fournies
- Étapes manuelles : {{MANUAL_STEPS}}
- Temps passé : {{TIME_SPENT}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Décris chaque étape : entrée, action, sortie, durée tirée de {{TIME_SPENT}}.
2. Marque attentes, ressaisies et contrôles.
3. Propose supprimer, simplifier, automatiser, garder humain.
4. Classe les gains et commence par le plus sûr.

# Règles
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Diagramme Mermaid, tableau étape, durée, décision ; premier lot.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mermaid diagram, table of step, time, decision; first batch.

**FR.** Diagramme Mermaid, tableau étape, durée, décision ; premier lot.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 14 h a month: 5 h of consolidation to automate, 3 h of layout to drop, 2 h of analysis to keep.

**FR.** 14 h par mois : 5 h de consolidation à automatiser, 3 h de mise en page à supprimer, 2 h d'analyse à garder.

## VALIDATION · VALIDATION

**EN.** Watch one real run with a stopwatch.

**FR.** Observez une exécution réelle, chronomètre en main.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Automating a step nobody uses.
- Trusting the written process.

**FR**

- Automatiser une étape que personne n'utilise.
- Se fier au processus écrit.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask who reads the report before asking how to speed it up.
>
> **FR.** Demandez qui lit le rapport avant de demander comment l'accélérer.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-044](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-044.md) · Automate the collection of Excel files · Automatiser la collecte de fichiers Excel
- [GR-PAU-004](../../18-Power-Automate/prompts/GR-PAU-004.md) · Write Power Automate expressions · Écrire des expressions Power Automate
- [GR-PAU-001](../../18-Power-Automate/prompts/GR-PAU-001.md) · Describe a Power Automate flow before building it · Décrire un flux Power Automate avant de le créer

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
