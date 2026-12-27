# GR-ENG-012 · Split a complex task into a prompt chain

### Découper une tâche complexe en chaîne de prompts

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-012)

| Field | Value |
|---|---|
| **ID** | GR-ENG-012 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Replace one giant prompt with controllable steps.

**FR.** Remplacer un prompt géant par des étapes contrôlables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TASK_DESCRIPTION}}` | Task description | Description de la tâche | Sort 300 requests a month · Classer 300 demandes par mois |
| `{{KEY_OUTPUTS}}` | Key outputs | Résultats essentiels | Total margin, closing cash · Marge totale, trésorerie finale |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Replace one giant prompt with controllable steps.

# Data supplied
- Task description: {{TASK_DESCRIPTION}}
- Key outputs: {{KEY_OUTPUTS}}

# Method
1. Find points where a human must check.
2. Cut the task there.
3. Write one prompt per step with precise input and output.
4. State what stops the chain.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagram, numbered prompts, input-output contract, stops.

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
Remplacer un prompt géant par des étapes contrôlables.

# Données fournies
- Description de la tâche : {{TASK_DESCRIPTION}}
- Résultats essentiels : {{KEY_OUTPUTS}}

# Méthode
1. Repère les points où un humain doit vérifier.
2. Coupe la tâche à ces endroits.
3. Écris un prompt par étape avec entrée et sortie précises.
4. Indique ce qui arrête la chaîne.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma, prompts numérotés, contrat d'entrée et sortie, arrêts.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagram, numbered prompts, input-output contract, stops.

**FR.** Schéma, prompts numérotés, contrat d'entrée et sortie, arrêts.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 1 extract, 2 check totals, 3 analyse, 4 write. Stop if the total differs.

**FR.** 1 extraire, 2 contrôler les totaux, 3 analyser, 4 rédiger. Arrêt si le total diffère.

## VALIDATION · VALIDATION

**EN.** Each output can be checked on its own.

**FR.** Chaque sortie peut être vérifiée seule.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Cutting by length rather than by checks.
- Passing an error along every step.

**FR**

- Couper selon la longueur plutôt que selon les contrôles.
- Transmettre une erreur à toutes les étapes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Cut where you would want to reread. That is the right place.
>
> **FR.** Coupez là où vous voudriez relire. C'est le bon endroit.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-023](../../16-AI-Agents/prompts/GR-AGT-023.md) · Split a task between several agents · Répartir une tâche entre plusieurs agents
- [GR-ENG-003](GR-ENG-003.md) · Clarify the hidden goal of a request · Clarifier l'objectif caché d'une demande
- [GR-XPB-001](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
