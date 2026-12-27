# GR-DAX-023 · Rebuild a calculation from a vague business request

### Reconstituer un calcul d'après une description métier floue

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-023)

| Field | Value |
|---|---|
| **ID** | GR-DAX-023 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Turn "I want to see performance" into two or three measures that can be approved.

**FR.** Transformer « je veux voir la performance » en deux ou trois mesures validables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_REQUEST}}` | Business request | Demande métier | Sales by region, returns deducted, year 2025 · Ventes par région, retours déduits, année 2025 |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn "I want to see performance" into two or three measures that can be approved.

# Data supplied
- Business request: {{BUSINESS_REQUEST}}
- Model schema: {{MODEL_SCHEMA}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Offer three readings of {{BUSINESS_REQUEST}}, each with the decision it supports.
2. Attach one possible DAX measure from {{MODEL_SCHEMA}} to each.
3. Show on a tiny example how the three can contradict each other.
4. Ask the one question that settles it.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of reading, decision, measure, example; final question.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Transformer « je veux voir la performance » en deux ou trois mesures validables.

# Données fournies
- Demande métier : {{BUSINESS_REQUEST}}
- Schéma du modèle : {{MODEL_SCHEMA}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Propose trois interprétations de {{BUSINESS_REQUEST}}, chacune avec la décision qu'elle éclaire.
2. Associe à chacune une mesure DAX possible avec {{MODEL_SCHEMA}}.
3. Montre sur un mini-exemple comment les trois peuvent se contredire.
4. Pose la question unique qui permet de trancher.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau interprétation, décision, mesure, exemple ; question finale.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of reading, decision, measure, example; final question.

**FR.** Tableau interprétation, décision, mesure, exemple ; question finale.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Sales rep performance": revenue, margin or target achievement. The top seller can be last on margin.

**FR.** « Performance vendeur » : chiffre d'affaires, marge ou atteinte d'objectif. Le premier en ventes peut être dernier en marge.

## VALIDATION · VALIDATION

**EN.** The requester chooses and confirms in writing.

**FR.** Le demandeur choisit lui-même et le confirme par écrit.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Choosing the reading that is easiest to code.
- Delivering all three and hoping to please.

**FR**

- Choisir l'interprétation la plus facile à coder.
- Livrer les trois en espérant plaire.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Bring the example where the definitions disagree. The meeting will take ten minutes instead of an hour.
>
> **FR.** Apportez l'exemple où les définitions se contredisent. La réunion durera dix minutes au lieu d'une heure.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-008](../../15-Microsoft-Copilot/prompts/GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI
- [GR-GEN-003](../../01-General-AI/prompts/GR-GEN-003.md) · Prepare a useful meeting · Préparer une réunion utile
- [GR-AGT-001](../../16-AI-Agents/prompts/GR-AGT-001.md) · Power BI analyst agent · Agent analyste Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
