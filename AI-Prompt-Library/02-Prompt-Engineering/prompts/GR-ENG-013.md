# GR-ENG-013 · Test a prompt's stability

### Tester la stabilité d'un prompt

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-013)

| Field | Value |
|---|---|
| **ID** | GR-ENG-013 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Know whether a prompt gives reliable results from run to run.

**FR.** Savoir si un prompt donne un résultat fiable d'une exécution à l'autre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{TEST_CASES}}` | Test cases | Cas de test | Common, incomplete, off-topic · Courant, incomplet, hors sujet |
| `{{EVALUATION_CRITERIA}}` | Evaluation criteria | Critères d'évaluation | Accuracy, clarity, sources · Exactitude, clarté, sources |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know whether a prompt gives reliable results from run to run.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Test cases: {{TEST_CASES}}
- Evaluation criteria: {{EVALUATION_CRITERIA}}

# Method
1. Prepare five cases: simple, common, incomplete, trap, off-topic.
2. Define expected result and forbidden error for each.
3. Set number of runs and pass threshold.
4. Provide the result sheet and decision rule.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Test cases, empty result sheet, decision rule.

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
Savoir si un prompt donne un résultat fiable d'une exécution à l'autre.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Cas de test : {{TEST_CASES}}
- Critères d'évaluation : {{EVALUATION_CRITERIA}}

# Méthode
1. Prépare cinq cas : simple, courant, incomplet, piégé, hors sujet.
2. Définis pour chacun le résultat attendu et l'erreur interdite.
3. Fixe le nombre d'exécutions et le seuil de réussite.
4. Fournis la feuille de résultats et la règle de décision.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cas de test, feuille de résultats vide, règle de décision.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Test cases, empty result sheet, decision rule.

**FR.** Cas de test, feuille de résultats vide, règle de décision.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 5 cases × 3 runs. Accepted if no forbidden error and 13 passes out of 15.

**FR.** 5 cas × 3 exécutions. Accepté si aucune erreur interdite et 13 réussites sur 15.

## VALIDATION · VALIDATION

**EN.** Recorded results come from real runs.

**FR.** Les résultats notés viennent de vraies exécutions.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Testing with the case used to write the prompt.
- Letting AI imagine the test results.

**FR**

- Tester avec le cas qui a servi à écrire le prompt.
- Laisser l'IA imaginer les résultats du test.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Rerun the test after each model change. Even yours.
>
> **FR.** Refaites le test après chaque changement de modèle. Même le vôtre.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-019](../../16-AI-Agents/prompts/GR-AGT-019.md) · Build a test set for an agent · Construire un jeu de tests pour un agent
- [GR-ADV-007](../../27-Advanced-Use-Cases/prompts/GR-ADV-007.md) · Evaluate an AI assistant before go-live · Évaluer un assistant IA avant sa mise en service
- [GR-COP-007](../../15-Microsoft-Copilot/prompts/GR-COP-007.md) · Measure how reliable Copilot is on a Power BI report · Mesurer la fiabilité de Copilot sur un rapport Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
