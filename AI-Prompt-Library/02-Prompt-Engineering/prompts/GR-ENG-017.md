# GR-ENG-017 · Write lasting system instructions

### Écrire des instructions système durables

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-017)

| Field | Value |
|---|---|
| **ID** | GR-ENG-017 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Write an assistant's permanent instructions without contradictions.

**FR.** Rédiger les consignes permanentes d'un assistant sans contradiction.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ASSISTANT_MISSION}}` | Assistant's mission | Mission de l'assistant | Answer questions about expenses · Répondre aux questions sur les frais |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{ALLOWED_ACTIONS}}` | Allowed actions | Actions autorisées | Read, prepare a draft. Never send · Lire, préparer un brouillon. Jamais envoyer |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write an assistant's permanent instructions without contradictions.

# Data supplied
- Assistant's mission: {{ASSISTANT_MISSION}}
- Target audience: {{TARGET_AUDIENCE}}
- Allowed actions: {{ALLOWED_ACTIONS}}

# Method
1. Set mission, audience and what the assistant refuses.
2. Rank rules by priority to settle conflicts.
3. Describe behaviour when in doubt.
4. Add three sample dialogues including a refusal.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Structured instructions, priority order, dialogues, tests.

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
Rédiger les consignes permanentes d'un assistant sans contradiction.

# Données fournies
- Mission de l'assistant : {{ASSISTANT_MISSION}}
- Public visé : {{TARGET_AUDIENCE}}
- Actions autorisées : {{ALLOWED_ACTIONS}}

# Méthode
1. Fixe mission, public et ce que l'assistant refuse.
2. Classe les règles par priorité pour régler les conflits.
3. Décris le comportement en cas de doute.
4. Ajoute trois dialogues d'exemple dont un refus.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Instructions structurées, ordre de priorité, dialogues, tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Structured instructions, priority order, dialogues, tests.

**FR.** Instructions structurées, ordre de priorité, dialogues, tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Priority: confidentiality, accuracy, usefulness, style. In a conflict, the first wins.

**FR.** Priorité : confidentialité, exactitude, utilité, style. En cas de conflit, la première gagne.

## VALIDATION · VALIDATION

**EN.** Look for two rules that clash in the same case.

**FR.** Cherchez deux règles qui s'opposent dans un même cas.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stacking rules after each incident.
- Putting a password or secret data there.

**FR**

- Empiler les règles après chaque incident.
- Y placer un mot de passe ou une donnée secrète.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Assume users will read these instructions. Put nothing secret in them.
>
> **FR.** Supposez que l'utilisateur lira ces instructions. N'y mettez rien de secret.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-011](../../15-Microsoft-Copilot/prompts/GR-COP-011.md) · Write instructions for a Copilot Studio agent · Écrire les instructions d'un agent Copilot Studio
- [GR-ADV-001](../../27-Advanced-Use-Cases/prompts/GR-ADV-001.md) · Build a question-answering base over documents · Construire une base de questions et réponses sur documents
- [GR-ADV-007](../../27-Advanced-Use-Cases/prompts/GR-ADV-007.md) · Evaluate an AI assistant before go-live · Évaluer un assistant IA avant sa mise en service

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
