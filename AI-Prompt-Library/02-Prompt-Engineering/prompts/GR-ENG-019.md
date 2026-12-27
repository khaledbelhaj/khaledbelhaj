# GR-ENG-019 · Have an answer checked in a second pass

### Faire vérifier une réponse par une seconde passe

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-019)

| Field | Value |
|---|---|
| **ID** | GR-ENG-019 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Build an independent review prompt that looks for errors.

**FR.** Construire un prompt de relecture indépendant qui cherche les erreurs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{AI_OUTPUT}}` | AI answer to review | Réponse d'IA à examiner | Paste the full answer · Coller la réponse complète |
| `{{REFERENCE_DATA}}` | Reference data | Données de référence | Extract of 50 verified rows · Extrait de 50 lignes vérifiées |
| `{{EVALUATION_CRITERIA}}` | Evaluation criteria | Critères d'évaluation | Accuracy, clarity, sources · Exactitude, clarté, sources |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build an independent review prompt that looks for errors.

# Data supplied
- AI answer to review: {{AI_OUTPUT}}
- Reference data: {{REFERENCE_DATA}}
- Evaluation criteria: {{EVALUATION_CRITERIA}}

# Method
1. Give the reviewer the answer and data, not the original reasoning.
2. Ask for recomputation and contradiction.
3. Require evidence for each error found.
4. Classify: to fix, to check, correct.

# Rules
- An AI review does not replace human approval of an important decision.
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Review prompt, error report with evidence.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'ingénierie de prompts qui teste avant de conclure.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Construire un prompt de relecture indépendant qui cherche les erreurs.

# Données fournies
- Réponse d'IA à examiner : {{AI_OUTPUT}}
- Données de référence : {{REFERENCE_DATA}}
- Critères d'évaluation : {{EVALUATION_CRITERIA}}

# Méthode
1. Donne au relecteur la réponse et les données, pas le raisonnement d'origine.
2. Demande de recalculer et de contredire.
3. Exige une preuve pour chaque erreur trouvée.
4. Classe : à corriger, à vérifier, correct.

# Règles
- La relecture par une IA ne remplace pas la validation humaine d'une décision importante.
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Prompt de relecture, rapport d'erreurs avec preuves.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Review prompt, error report with evidence.

**FR.** Prompt de relecture, rapport d'erreurs avec preuves.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Error: the 2025 total of 3,213,201 includes 3 duplicate orders. Correct value: 3,208,524. Evidence: order numbers.

**FR.** Erreur : le total 2025 de 3 213 201 inclut 3 commandes en double. Valeur correcte : 3 208 524. Preuve : numéros de commande.

## VALIDATION · VALIDATION

**EN.** Slip in a deliberate error: the reviewer finds it.

**FR.** Glissez une erreur volontaire : le relecteur la trouve.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking "are you sure?" in the same conversation.
- Correcting without evidence.

**FR**

- Demander « es-tu sûr ? » dans la même conversation.
- Corriger sans preuve.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Open a new conversation for the review. The original context influences.
>
> **FR.** Ouvrez une nouvelle conversation pour la relecture. Le contexte d'origine influence.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-043](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-043.md) · Have a second AI review a migration · Faire relire une migration par une seconde IA
- [GR-ENG-005](GR-ENG-005.md) · Reduce the hallucination risk of a prompt · Réduire le risque d'hallucination d'un prompt
- [GR-ADV-006](../../27-Advanced-Use-Cases/prompts/GR-ADV-006.md) · Automate a narrative report and check every figure · Automatiser un rapport narratif en contrôlant chaque chiffre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
