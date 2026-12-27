# GR-ENG-002 · Find what is missing in a prompt

### Trouver les informations manquantes d'un prompt

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-002)

| Field | Value |
|---|---|
| **ID** | GR-ENG-002 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Get the list of questions to settle before running a prompt.

**FR.** Obtenir la liste des questions à résoudre avant de lancer un prompt.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get the list of questions to settle before running a prompt.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}

# Method
1. Mentally simulate the answer and note every assumption needed.
2. Rank them: blocking, important, minor.
3. Turn blocking ones into closed questions with choices.
4. Suggest a default value for the others.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of assumption, severity, question, default value.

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
Obtenir la liste des questions à résoudre avant de lancer un prompt.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}

# Méthode
1. Simule mentalement la réponse et note chaque supposition nécessaire.
2. Classe-les : bloquante, importante, secondaire.
3. Transforme les bloquantes en questions fermées avec choix.
4. Propose une valeur par défaut pour les autres.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table supposition, gravité, question, valeur par défaut.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of assumption, severity, question, default value.

**FR.** Table supposition, gravité, question, valeur par défaut.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Blocking: "margin" as a value or a rate? Default: both, rate second.

**FR.** Bloquante : « marge » en valeur ou en taux ? Par défaut : les deux, le taux en second.

## VALIDATION · VALIDATION

**EN.** No important assumption remains without a question or default.

**FR.** Aucune supposition importante ne reste sans question ni défaut.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking twenty questions: nobody answers.
- Asking for what is already written.

**FR**

- Poser vingt questions : personne n'y répond.
- Demander ce qui est déjà écrit.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Five questions at most. Beyond that, the topic itself is not ready.
>
> **FR.** Cinq questions au plus. Au-delà, le sujet lui-même n'est pas mûr.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-015](../../10-Management-Control/prompts/GR-CTL-015.md) · Run a sensitivity analysis · Mener une analyse de sensibilité
- [GR-ENG-014](GR-ENG-014.md) · Turn a prompt into a reusable template · Transformer un prompt en modèle réutilisable
- [GR-DAX-013](../../06-DAX/prompts/GR-DAX-013.md) · Create dynamic Top N rankings with "Others" · Créer des classements dynamiques Top N avec « Autres »

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
