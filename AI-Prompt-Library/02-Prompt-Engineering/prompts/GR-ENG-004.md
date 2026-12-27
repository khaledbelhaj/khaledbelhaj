# GR-ENG-004 · Detect ambiguities in a prompt

### Détecter les ambiguïtés d'un prompt

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-004)

| Field | Value |
|---|---|
| **ID** | GR-ENG-004 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Spot words that can be understood in several ways.

**FR.** Repérer les mots qui peuvent être compris de plusieurs façons.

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
Spot words that can be understood in several ways.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}

# Method
1. Underline every multi-meaning, relative or unmeasurable term.
2. Give two possible readings and their effect on the result.
3. Suggest wording allowing only one.
4. Rewrite the whole prompt.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of term, readings, effect, rewording; rewritten prompt.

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
Repérer les mots qui peuvent être compris de plusieurs façons.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}

# Méthode
1. Souligne chaque terme à sens multiple, relatif ou non mesurable.
2. Donne deux lectures possibles et leur effet sur le résultat.
3. Propose une formulation qui n'en permet qu'une.
4. Réécris le prompt entier.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table terme, lectures, effet, reformulation ; prompt réécrit.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of term, readings, effect, rewording; rewritten prompt.

**FR.** Table terme, lectures, effet, reformulation ; prompt réécrit.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Recent customers": created in 2025, or ordering in 2025? The two lists overlap only partly.

**FR.** « Clients récents » : créés en 2025, ou ayant commandé en 2025 ? Les deux listes ne se recoupent qu'en partie.

## VALIDATION · VALIDATION

**EN.** Two colleagues read the final version and understand it alike.

**FR.** Deux collègues lisent la version finale et la comprennent pareil.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping "good", "recent", "important".
- Fixing a minor ambiguity and missing the main one.

**FR**

- Garder « bon », « récent », « important ».
- Lever une ambiguïté sans grande conséquence et rater la principale.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Have someone from another department read your prompt. They will find it in a minute.
>
> **FR.** Faites lire votre prompt à quelqu'un d'un autre service. Il trouvera en une minute.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-023](../../06-DAX/prompts/GR-DAX-023.md) · Rebuild a calculation from a vague business request · Reconstituer un calcul d'après une description métier floue
- [GR-ENG-001](GR-ENG-001.md) · Improve an existing prompt · Améliorer un prompt existant
- [GR-GEN-008](../../01-General-AI/prompts/GR-GEN-008.md) · Translate a professional document · Traduire un document professionnel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
