# GR-ENG-009 · Adapt a prompt to different AI tools

### Adapter un prompt à différents outils d'IA

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-009)

| Field | Value |
|---|---|
| **ID** | GR-ENG-009 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Adjust a prompt to the tool really used: files, web, application, limits.

**FR.** Ajuster un prompt à l'outil réellement utilisé : fichiers, web, application, limites.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{AI_TOOL_LIST}}` | Target AI tools | Outils d'IA visés | ChatGPT, Claude, Copilot in Excel · ChatGPT, Claude, Copilot dans Excel |
| `{{TOOL_CAPABILITIES}}` | Verified tool capabilities | Capacités vérifiées des outils | Accepts .xlsx, runs code (page dated 12 March) · Accepte .xlsx, exécute du code (page du 12 mars) |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Adjust a prompt to the tool really used: files, web, application, limits.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Target AI tools: {{AI_TOOL_LIST}}
- Verified tool capabilities: {{TOOL_CAPABILITIES}}

# Method
1. Separate the common core from what depends on the tool.
2. For each tool, state how to provide the data.
3. Adapt length, format and steps to {{TOOL_CAPABILITIES}}.
4. Mark what must be checked in official documentation.

# Rules
- Do not claim any tool capability missing from {{TOOL_CAPABILITIES}}.
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Common core, variant by tool, points to check.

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
Ajuster un prompt à l'outil réellement utilisé : fichiers, web, application, limites.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Outils d'IA visés : {{AI_TOOL_LIST}}
- Capacités vérifiées des outils : {{TOOL_CAPABILITIES}}

# Méthode
1. Sépare le cœur du prompt, commun, et ce qui dépend de l'outil.
2. Pour chaque outil, indique comment fournir les données.
3. Adapte longueur, format et étapes selon {{TOOL_CAPABILITIES}}.
4. Marque ce qui doit être vérifié dans la documentation officielle.

# Règles
- N'affirme aucune capacité d'outil qui ne figure pas dans {{TOOL_CAPABILITIES}}.
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cœur commun, variante par outil, points à vérifier.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Common core, variant by tool, points to check.

**FR.** Cœur commun, variante par outil, points à vérifier.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Copilot in Excel works in the open workbook: no need to paste columns, name the table.

**FR.** Copilot dans Excel travaille dans le classeur ouvert : inutile de coller les colonnes, il faut nommer le tableau.

## VALIDATION · VALIDATION

**EN.** Try each variant in the target tool.

**FR.** Essayez chaque variante dans l'outil visé.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Believing one prompt works everywhere.
- Trusting a capability read a year ago.

**FR**

- Croire qu'un prompt marche partout.
- Se fier à une capacité lue il y a un an.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask first: where is the data, and can the tool see it?
>
> **FR.** Demandez-vous d'abord : où sont les données, et l'outil les voit-il ?

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-006](../../19-Training-Education/prompts/GR-TRN-006.md) · Adapt training to a mixed group · Adapter une formation à un groupe hétérogène
- [GR-ENG-016](GR-ENG-016.md) · Choose the right output format · Choisir le bon format de sortie
- [GR-GOV-008](../../21-AI-Governance/prompts/GR-GOV-008.md) · React to a data leak to an AI tool · Réagir à une fuite de données vers une IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
