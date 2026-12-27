# GR-GEN-001 · Summarise a long report for a decision

### Résumer un long rapport pour une décision

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-001)

| Field | Value |
|---|---|
| **ID** | GR-GEN-001 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Extract from a document what changes a decision, with page references.

**FR.** Extraire d'un document ce qui change une décision, avec les pages de référence.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT}}` | Document | Document | Annual report, 48 pages · Rapport annuel, 48 pages |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Extract from a document what changes a decision, with page references.

# Data supplied
- Document: {{DOCUMENT}}
- Decision needed: {{DECISION_NEEDED}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Read {{DOCUMENT}} with one question in mind: {{DECISION_NEEDED}}.
2. Keep five points at most and quote the page for each.
3. Flag what the document does not say.
4. Give internal contradictions.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two-sentence answer, five points with page, gaps, contradictions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Extraire d'un document ce qui change une décision, avec les pages de référence.

# Données fournies
- Document : {{DOCUMENT}}
- Décision attendue : {{DECISION_NEEDED}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Lis {{DOCUMENT}} avec une seule question en tête : {{DECISION_NEEDED}}.
2. Retiens cinq points au plus et cite la page de chacun.
3. Signale ce que le document ne dit pas.
4. Donne les contradictions internes.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Réponse en deux phrases, cinq points avec page, manques, contradictions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two-sentence answer, five points with page, gaps, contradictions.

**FR.** Réponse en deux phrases, cinq points avec page, manques, contradictions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Cost rises from 80 to 95k (p. 12). The deadline is not quantified."

**FR.** « Le coût passe de 80 à 95 k (p. 12). Le délai n'est pas chiffré. »

## VALIDATION · VALIDATION

**EN.** Open three quoted pages and check the sentences.

**FR.** Ouvrez trois pages citées et vérifiez les phrases.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking to "summarise" without saying why.
- Sharing the summary without the document.

**FR**

- Demander « résume » sans dire pour quoi faire.
- Diffuser le résumé sans le document.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A summary without a question is just a shorter text.
>
> **FR.** Un résumé sans question est seulement un texte plus court.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-009](../../15-Microsoft-Copilot/prompts/GR-COP-009.md) · Find information across the company · Retrouver une information dans l'entreprise
- [GR-COP-003](../../15-Microsoft-Copilot/prompts/GR-COP-003.md) · Summarise a long Outlook thread · Résumer un long échange Outlook
- [GR-AGT-012](../../16-AI-Agents/prompts/GR-AGT-012.md) · Document watch agent · Agent de veille documentaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
