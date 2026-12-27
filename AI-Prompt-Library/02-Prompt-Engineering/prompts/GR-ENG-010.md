# GR-ENG-010 · Shorten an overlong prompt

### Raccourcir un prompt trop long

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-010)

| Field | Value |
|---|---|
| **ID** | GR-ENG-010 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Cut a prompt's length while keeping everything that changes the answer.

**FR.** Diminuer la longueur d'un prompt en gardant tout ce qui change la réponse.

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
Cut a prompt's length while keeping everything that changes the answer.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}

# Method
1. Sort each sentence: changes the result, repeats, decorates.
2. Remove the last two categories.
3. Merge similar rules and remove contradictions.
4. Flag risky removals to test.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Short prompt, table of removals, suggested tests.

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
Diminuer la longueur d'un prompt en gardant tout ce qui change la réponse.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}

# Méthode
1. Classe chaque phrase : change le résultat, répète, décore.
2. Supprime les deux dernières catégories.
3. Fusionne les règles proches et retire les contradictions.
4. Signale les suppressions risquées à tester.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Prompt court, table des suppressions, tests conseillés.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Short prompt, table of removals, suggested tests.

**FR.** Prompt court, table des suppressions, tests conseillés.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "You are the best expert in the world": removed, no effect on the requested method.

**FR.** « Tu es le meilleur expert mondial » : supprimé, sans effet sur la méthode demandée.

## VALIDATION · VALIDATION

**EN.** Three runs before and after give equivalent content.

**FR.** Trois exécutions avant et après donnent un contenu équivalent.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Cutting examples first.
- Keeping two opposing rules.

**FR**

- Couper les exemples en premier.
- Garder deux règles qui s'opposent.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep the example, cut the adjective.
>
> **FR.** Gardez l'exemple, coupez l'adjectif.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision
- [GR-ENG-016](GR-ENG-016.md) · Choose the right output format · Choisir le bon format de sortie
- [GR-COP-009](../../15-Microsoft-Copilot/prompts/GR-COP-009.md) · Find information across the company · Retrouver une information dans l'entreprise

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
