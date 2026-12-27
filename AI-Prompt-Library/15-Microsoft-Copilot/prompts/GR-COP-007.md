# GR-COP-007 · Measure how reliable Copilot is on a Power BI report

### Mesurer la fiabilité de Copilot sur un rapport Power BI

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-007)

| Field | Value |
|---|---|
| **ID** | GR-COP-007 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | Copilot in Power BI |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Decide with evidence whether Copilot can be opened to a report's users.

**FR.** Décider, preuves en main, si Copilot peut être ouvert aux utilisateurs d'un rapport.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_DESCRIPTION}}` | Report description | Description du rapport | Monthly sales tracking, 3 pages · Suivi mensuel des ventes, 3 pages |
| `{{USER_QUESTIONS}}` | User questions | Questions des utilisateurs | How much did we sell in March? · Combien avons-nous vendu en mars ? |
| `{{REFERENCE_TOTALS}}` | Reference totals | Totaux de référence | 2025 sales: 3,208,524 · Ventes 2025 : 3 208 524 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide with evidence whether Copilot can be opened to a report's users.

# Data supplied
- Report description: {{REPORT_DESCRIPTION}}
- User questions: {{USER_QUESTIONS}}
- Reference totals: {{REFERENCE_TOTALS}}

# Method
1. Sort {{USER_QUESTIONS}}: simple, with a filter, ambiguous, no answer in the model.
2. Prepare the reference answer for each from {{REFERENCE_TOTALS}}.
3. Create a grid: right, wrong, incomplete, correct refusal.
4. Set the minimum result for opening access and what to do otherwise.

# Rules
- Recall prerequisites to check: paid capacity and administrator setting.
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Twenty questions with references, scoring grid, threshold, decision.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Décider, preuves en main, si Copilot peut être ouvert aux utilisateurs d'un rapport.

# Données fournies
- Description du rapport : {{REPORT_DESCRIPTION}}
- Questions des utilisateurs : {{USER_QUESTIONS}}
- Totaux de référence : {{REFERENCE_TOTALS}}

# Méthode
1. Classe {{USER_QUESTIONS}} : simple, avec filtre, ambiguë, sans réponse dans le modèle.
2. Prépare pour chacune la réponse de référence depuis {{REFERENCE_TOTALS}}.
3. Crée une grille : juste, faux, incomplet, refus correct.
4. Fixe le résultat minimal pour ouvrir l'accès et la mesure à prendre sinon.

# Règles
- Rappelle les prérequis à vérifier : capacité payante et réglage de l'administrateur.
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Vingt questions avec référence, grille de notation, seuil, décision.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Twenty questions with references, scoring grid, threshold, decision.

**FR.** Vingt questions avec référence, grille de notation, seuil, décision.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 20 questions: 14 right, 3 wrong, 2 incomplete, 1 correct refusal. Threshold set at 18: fix the model before opening.

**FR.** 20 questions : 14 justes, 3 fausses, 2 incomplètes, 1 refus correct. Seuil fixé à 18 : on corrige le modèle avant d'ouvrir.

## VALIDATION · VALIDATION

**EN.** Replay five questions with other words.

**FR.** Rejouez cinq questions avec d'autres mots.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Testing only easy questions.
- Changing the threshold after seeing the result.

**FR**

- Ne tester que les questions faciles.
- Changer le seuil après avoir vu le résultat.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A confident wrong answer costs more than a refusal. Count them separately.
>
> **FR.** Une réponse fausse et assurée coûte plus cher qu'un refus. Comptez-les séparément.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-011](../../03-Power-BI/prompts/GR-PBI-011.md) · Make a model understandable to Copilot · Rendre un modèle compréhensible par Copilot
- [GR-COP-008](GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI
- [GR-PBI-025](../../03-Power-BI/prompts/GR-PBI-025.md) · Check a report before go-live · Vérifier un rapport avant la mise en production

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
