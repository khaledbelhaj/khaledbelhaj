# GR-GEN-005 · Run verifiable desk research

### Mener une recherche documentaire vérifiable

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-005)

| Field | Value |
|---|---|
| **ID** | GR-GEN-005 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Answer a question with open, dated and checkable sources.

**FR.** Répondre à une question avec des sources ouvertes, datées et contrôlables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{RESEARCH_QUESTION}}` | Research question | Question de recherche | Which notice period applies? · Quel délai de préavis s'applique ? |
| `{{SOURCE_RULES}}` | Source rules | Règles sur les sources | Official sites, under two years old · Sites officiels, moins de deux ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Answer a question with open, dated and checkable sources.

# Data supplied
- Research question: {{RESEARCH_QUESTION}}
- Source rules: {{SOURCE_RULES}}

# Method
1. Break {{RESEARCH_QUESTION}} into sub-questions.
2. Look for sources matching {{SOURCE_RULES}}, primary ones first.
3. Link each claim to its source and date.
4. Show disagreements and what remains unknown.

# Rules
- Without web access, say so and provide only a research plan.
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Short answer, table of claim, source, date, confidence; unknowns.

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
Répondre à une question avec des sources ouvertes, datées et contrôlables.

# Données fournies
- Question de recherche : {{RESEARCH_QUESTION}}
- Règles sur les sources : {{SOURCE_RULES}}

# Méthode
1. Découpe {{RESEARCH_QUESTION}} en sous-questions.
2. Cherche les sources conformes à {{SOURCE_RULES}}, primaires d'abord.
3. Associe chaque affirmation à sa source et à sa date.
4. Montre les désaccords et ce qui reste inconnu.

# Règles
- Sans accès au web, dis-le et fournis seulement un plan de recherche.
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Réponse courte, tableau affirmation, source, date, confiance ; inconnues.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Short answer, table of claim, source, date, confidence; unknowns.

**FR.** Réponse courte, tableau affirmation, source, date, confiance ; inconnues.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Claim: "The threshold is 10,000". Source: official text, 2026. Confidence: high.

**FR.** Affirmation : « Le seuil est de 10 000 ». Source : texte officiel, 2026. Confiance : élevée.

## VALIDATION · VALIDATION

**EN.** Open every link: the page must exist and say it.

**FR.** Ouvrez chaque lien : la page doit exister et dire cela.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Accepting a source you have not opened.
- Quoting an article that quotes an article.

**FR**

- Accepter une source que l'on n'a pas ouverte.
- Citer un article qui cite un article.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A reference that looks real is not a real reference. Click.
>
> **FR.** Une référence qui ressemble à une vraie n'est pas une vraie référence. Cliquez.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-009](../../15-Microsoft-Copilot/prompts/GR-COP-009.md) · Find information across the company · Retrouver une information dans l'entreprise
- [GR-ENG-006](../../02-Prompt-Engineering/prompts/GR-ENG-006.md) · Check the sources quoted by an AI · Contrôler les sources citées par une IA
- [GR-PQ-012](../../05-Power-Query/prompts/GR-PQ-012.md) · Match two lists with fuzzy matching · Rapprocher deux listes par correspondance approximative

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
