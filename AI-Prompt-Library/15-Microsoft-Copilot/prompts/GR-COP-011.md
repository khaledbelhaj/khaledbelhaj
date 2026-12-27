# GR-COP-011 · Write instructions for a Copilot Studio agent

### Écrire les instructions d'un agent Copilot Studio

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-011)

| Field | Value |
|---|---|
| **ID** | GR-COP-011 |
| **CATEGORY** | Microsoft Copilot · Work with your company data |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | Copilot Studio |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Write clear instructions linked to knowledge and actions.

**FR.** Rédiger des instructions claires, reliées aux connaissances et aux actions.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ASSISTANT_MISSION}}` | Assistant's mission | Mission de l'assistant | Answer questions about expenses · Répondre aux questions sur les frais |
| `{{KNOWLEDGE_SOURCES}}` | Knowledge sources | Sources de connaissance | HR guide 2026, signed notes · Guide RH 2026, notes signées |
| `{{ALLOWED_ACTIONS}}` | Allowed actions | Actions autorisées | Read, prepare a draft. Never send · Lire, préparer un brouillon. Jamais envoyer |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write clear instructions linked to knowledge and actions.

# Data supplied
- Assistant's mission: {{ASSISTANT_MISSION}}
- Knowledge sources: {{KNOWLEDGE_SOURCES}}
- Allowed actions: {{ALLOWED_ACTIONS}}

# Method
1. Write goal, audience and tone in three lines.
2. Match each question type with a source.
3. Describe when to use an action and when to ask for confirmation.
4. Add the answer to give without a source.

# Rules
- Check current limits and licences on the official page before promising a capability.
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ready-to-paste instructions, question-source table, tests.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Rédiger des instructions claires, reliées aux connaissances et aux actions.

# Données fournies
- Mission de l'assistant : {{ASSISTANT_MISSION}}
- Sources de connaissance : {{KNOWLEDGE_SOURCES}}
- Actions autorisées : {{ALLOWED_ACTIONS}}

# Méthode
1. Écris objectif, public et ton en trois lignes.
2. Associe chaque type de question à une source.
3. Décris quand utiliser une action et quand demander confirmation.
4. Ajoute la réponse à donner sans source.

# Règles
- Vérifie les limites et licences en vigueur sur la page officielle avant de promettre une capacité.
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Instructions prêtes à coller, table question et source, tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ready-to-paste instructions, question-source table, tests.

**FR.** Instructions prêtes à coller, table question et source, tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "For expenses, use Expense_guide_2026.pdf. If the answer is not there, say so and give the contact."

**FR.** « Pour les frais, utilise Guide_frais_2026.pdf. Si la réponse n'y est pas, dis-le et donne le contact. »

## VALIDATION · VALIDATION

**EN.** Ask a question whose answer is nowhere.

**FR.** Posez une question dont la réponse n'est nulle part.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Pasting the whole policy into the instructions.
- Forgetting to publish after a change.

**FR**

- Coller toute la politique dans les instructions.
- Oublier de publier après modification.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Instructions guide, sources answer. Do not mix them.
>
> **FR.** Les instructions guident, les sources répondent. Ne mélangez pas les deux.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-017](../../02-Prompt-Engineering/prompts/GR-ENG-017.md) · Write lasting system instructions · Écrire des instructions système durables
- [GR-COP-012](GR-COP-012.md) · Design a guided Copilot Studio topic · Concevoir une rubrique guidée Copilot Studio
- [GR-AGT-020](../../16-AI-Agents/prompts/GR-AGT-020.md) · Prepare an agent's knowledge sources · Préparer les sources de connaissance d'un agent

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
