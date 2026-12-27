# GR-ENG-006 · Check the sources quoted by an AI

### Contrôler les sources citées par une IA

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-006)

| Field | Value |
|---|---|
| **ID** | GR-ENG-006 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Verify that each source exists, says so and has authority.

**FR.** Vérifier que chaque source existe, dit bien cela et fait autorité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{AI_OUTPUT}}` | AI answer to review | Réponse d'IA à examiner | Paste the full answer · Coller la réponse complète |
| `{{SOURCE_RULES}}` | Source rules | Règles sur les sources | Official sites, under two years old · Sites officiels, moins de deux ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Verify that each source exists, says so and has authority.

# Data supplied
- AI answer to review: {{AI_OUTPUT}}
- Source rules: {{SOURCE_RULES}}

# Method
1. Extract each claim and its source.
2. Mark claims without a source.
3. For each source, say what to open and look for.
4. Classify: confirmed, to check, not found.

# Rules
- Mark "confirmed" only if you could consult the page.
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of claim, source, passage to look for, status.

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
Vérifier que chaque source existe, dit bien cela et fait autorité.

# Données fournies
- Réponse d'IA à examiner : {{AI_OUTPUT}}
- Règles sur les sources : {{SOURCE_RULES}}

# Méthode
1. Extrais chaque affirmation et la source associée.
2. Marque les affirmations sans source.
3. Donne pour chaque source ce qu'il faut ouvrir et chercher.
4. Classe : confirmée, à vérifier, introuvable.

# Règles
- Ne marque « confirmée » que si tu as pu consulter la page.
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table affirmation, source, passage à chercher, statut.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of claim, source, passage to look for, status.

**FR.** Table affirmation, source, passage à chercher, statut.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 9 claims, 6 with a source, 4 pages opened, 1 dead link.

**FR.** 9 affirmations, 6 avec source, 4 pages ouvertes, 1 lien inexistant.

## VALIDATION · VALIDATION

**EN.** A human opens the sources behind claims that matter.

**FR.** Un humain ouvre les sources des affirmations qui comptent.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Checking that the link works without reading the page.
- Accepting a summary of a source.

**FR**

- Vérifier que le lien fonctionne sans lire la page.
- Accepter un résumé de source.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask for the exact sentence, not just the link. It can be searched in two seconds.
>
> **FR.** Demandez la phrase exacte, pas seulement le lien. Elle se recherche en deux secondes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-084](../../04-Excel/prompts/GR-XLS-084.md) · Verify an AI-made analysis in Excel · Vérifier une analyse produite par une IA dans Excel
- [GR-GEN-005](../../01-General-AI/prompts/GR-GEN-005.md) · Run verifiable desk research · Mener une recherche documentaire vérifiable
- [GR-GEN-019](../../01-General-AI/prompts/GR-GEN-019.md) · Check a claim before repeating it · Vérifier une affirmation avant de la reprendre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
