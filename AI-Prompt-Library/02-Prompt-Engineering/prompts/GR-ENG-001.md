# GR-ENG-001 · Improve an existing prompt

### Améliorer un prompt existant

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-001)

| Field | Value |
|---|---|
| **ID** | GR-ENG-001 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Rewrite a prompt for a more precise result without changing the intent.

**FR.** Réécrire un prompt pour obtenir un résultat plus précis, sans changer l'intention.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{USAGE_SITUATION}}` | Situation of use | Situation d'usage | Every Monday, for the 9 am meeting · Chaque lundi, pour la réunion de 9 h |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Rewrite a prompt for a more precise result without changing the intent.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Situation of use: {{USAGE_SITUATION}}

# Method
1. Restate the intent of {{ORIGINAL_PROMPT}} in one sentence.
2. Diagnose: context, role, data, constraints, format, check.
3. Write the improved version, as short as possible.
4. Justify each addition by the flaw it fixes.

# Rules
- Do not run the prompt: only improve it.
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Intent, diagnosis, improved prompt in a block, table of additions.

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
Réécrire un prompt pour obtenir un résultat plus précis, sans changer l'intention.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Situation d'usage : {{USAGE_SITUATION}}

# Méthode
1. Reformule l'intention d'{{ORIGINAL_PROMPT}} en une phrase.
2. Diagnostique : contexte, rôle, données, contraintes, format, contrôle.
3. Écris la version améliorée, aussi courte que possible.
4. Justifie chaque ajout par le défaut qu'il corrige.

# Règles
- N'exécute pas le prompt : tu l'améliores seulement.
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Intention, diagnostic, prompt amélioré dans un bloc, table des ajouts.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Intent, diagnosis, improved prompt in a block, table of additions.

**FR.** Intention, diagnostic, prompt amélioré dans un bloc, table des ajouts.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Analyse my sales" becomes a request with columns, period, three questions and an expected table.

**FR.** « Analyse mes ventes » devient une demande avec colonnes, période, trois questions et un tableau attendu.

## VALIDATION · VALIDATION

**EN.** Run the old and the new on the same case.

**FR.** Exécutez l'ancien et le nouveau sur le même cas.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Making it longer without making it more precise.
- Forgetting to say what the result is for.

**FR**

- Allonger sans préciser.
- Oublier de dire à quoi servira le résultat.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An addition that fixes no observed flaw is noise. Remove it.
>
> **FR.** Un ajout qui ne corrige aucun défaut observé est du bruit. Supprimez-le.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-008](../../19-Training-Education/prompts/GR-TRN-008.md) · Improve a CV honestly · Améliorer un CV avec honnêteté
- [GR-ENG-004](GR-ENG-004.md) · Detect ambiguities in a prompt · Détecter les ambiguïtés d'un prompt
- [GR-TRN-007](../../19-Training-Education/prompts/GR-TRN-007.md) · Simulate an interview or difficult situation · Simuler un entretien ou une situation difficile

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
