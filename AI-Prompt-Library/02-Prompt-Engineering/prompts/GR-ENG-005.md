# GR-ENG-005 · Reduce the hallucination risk of a prompt

### Réduire le risque d'hallucination d'un prompt

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-005)

| Field | Value |
|---|---|
| **ID** | GR-ENG-005 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Add guardrails so that AI says "I do not know".

**FR.** Ajouter des garde-fous pour que l'IA dise « je ne sais pas ».

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{RISK_PRIORITIES}}` | Priority risks | Risques prioritaires | Confidentiality, wrong figure · Confidentialité, erreur de chiffre |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Add guardrails so that AI says "I do not know".

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Priority risks: {{RISK_PRIORITIES}}

# Method
1. Spot what the prompt invites to invent: figures, names, references, dates.
2. Add a mandatory source or a "not found" exit.
3. Require separation between fact, deduction and assumption.
4. Plan a trick question whose answer is absent.

# Rules
- Never promise an error-free answer: these rules lower the risk, they do not remove it.
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Risk areas, reinforced prompt, trick question, expected answer.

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
Ajouter des garde-fous pour que l'IA dise « je ne sais pas ».

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Risques prioritaires : {{RISK_PRIORITIES}}

# Méthode
1. Repère ce que le prompt pousse à inventer : chiffres, noms, références, dates.
2. Ajoute une source obligatoire ou une sortie « non trouvé ».
3. Demande une séparation entre fait, déduction et supposition.
4. Prévois une question piège dont la réponse est absente.

# Règles
- Ne promets jamais une réponse sans erreur : ces règles réduisent le risque, elles ne le suppriment pas.
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Zones à risque, prompt renforcé, question piège, réponse attendue.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Risk areas, reinforced prompt, trick question, expected answer.

**FR.** Zones à risque, prompt renforcé, question piège, réponse attendue.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Trick question: "What is the supplier's VAT number?" when it is not in the document.

**FR.** Question piège : « Quel est le numéro de TVA du fournisseur ? » alors qu'il ne figure pas dans le document.

## VALIDATION · VALIDATION

**EN.** The trick question gets "not found".

**FR.** La question piège obtient « non trouvé ».

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "do not hallucinate" and stopping there.
- Trusting an answer because it is well written.

**FR**

- Écrire « n'hallucine pas » et s'arrêter là.
- Croire une réponse parce qu'elle est bien rédigée.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Offering an exit works better than forbidding. Allow "I do not know".
>
> **FR.** Donner une porte de sortie marche mieux qu'interdire. Autorisez « je ne sais pas ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-019](GR-ENG-019.md) · Have an answer checked in a second pass · Faire vérifier une réponse par une seconde passe
- [GR-ENG-006](GR-ENG-006.md) · Check the sources quoted by an AI · Contrôler les sources citées par une IA
- [GR-GOV-004](../../21-AI-Governance/prompts/GR-GOV-004.md) · Assess the risks of an AI use case · Évaluer les risques d'un cas d'usage d'IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
