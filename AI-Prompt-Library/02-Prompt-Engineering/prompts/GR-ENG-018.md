# GR-ENG-018 · Diagnose a poor AI answer

### Diagnostiquer une mauvaise réponse d'IA

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-018)

| Field | Value |
|---|---|
| **ID** | GR-ENG-018 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Understand why the answer disappoints and what to change.

**FR.** Comprendre pourquoi la réponse est décevante et quoi changer.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{AI_OUTPUT}}` | AI answer to review | Réponse d'IA à examiner | Paste the full answer · Coller la réponse complète |
| `{{EXPECTED_RESULT}}` | Expected result | Résultat attendu | A 4-row table, one per region · Un tableau de 4 lignes, une par région |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand why the answer disappoints and what to change.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- AI answer to review: {{AI_OUTPUT}}
- Expected result: {{EXPECTED_RESULT}}

# Method
1. Describe the gap between {{AI_OUTPUT}} and {{EXPECTED_RESULT}}.
2. Assign the cause: missing data, vague instruction, oversized task, wrong tool.
3. Suggest a single change to test.
4. Say when to drop AI for this task.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Gap, likely cause with evidence, change, test.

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
Comprendre pourquoi la réponse est décevante et quoi changer.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Réponse d'IA à examiner : {{AI_OUTPUT}}
- Résultat attendu : {{EXPECTED_RESULT}}

# Méthode
1. Décris l'écart entre {{AI_OUTPUT}} et {{EXPECTED_RESULT}}.
2. Attribue la cause : donnée absente, consigne floue, tâche trop large, outil inadapté.
3. Propose un seul changement à tester.
4. Dis quand il faut abandonner l'IA pour cette tâche.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Écart, cause probable avec preuve, changement, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Gap, likely cause with evidence, change, test.

**FR.** Écart, cause probable avec preuve, changement, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Wrong total on 3,000 pasted rows: wrong tool. Use a formula or a tool that runs code.

**FR.** Total faux sur 3 000 lignes collées : outil inadapté. Utiliser une formule ou un outil qui exécute du code.

## VALIDATION · VALIDATION

**EN.** The change alone improves the result.

**FR.** Le changement seul améliore le résultat.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Changing five things at once.
- Repeating the same request in capitals.

**FR**

- Changer cinq choses à la fois.
- Répéter la même demande en majuscules.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An exact calculation needs computing, not writing. Check the tool before the prompt.
>
> **FR.** Un calcul exact demande un calcul, pas un texte. Vérifiez l'outil avant le prompt.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-020](../../03-Power-BI/prompts/GR-PBI-020.md) · Diagnose a refresh failure · Diagnostiquer un échec d'actualisation
- [GR-XLS-068](../../04-Excel/prompts/GR-XLS-068.md) · Diagnose a failing Excel query · Diagnostiquer une requête Excel qui échoue
- [GR-SQL-004](../../07-SQL/prompts/GR-SQL-004.md) · Compare two periods in a single query · Comparer deux périodes dans une même requête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
