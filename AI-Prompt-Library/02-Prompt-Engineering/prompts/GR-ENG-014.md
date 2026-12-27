# GR-ENG-014 · Turn a prompt into a reusable template

### Transformer un prompt en modèle réutilisable

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-014)

| Field | Value |
|---|---|
| **ID** | GR-ENG-014 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Replace variable elements with documented fields.

**FR.** Remplacer les éléments variables par des champs documentés.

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
Replace variable elements with documented fields.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Situation of use: {{USAGE_SITUATION}}

# Method
1. Find what will change at each use.
2. Name each variable in capitals and explain it.
3. Give a sample value and a forbidden value.
4. Add an empty-variable check at the start.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Template, variable dictionary, filled example.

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
Remplacer les éléments variables par des champs documentés.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Situation d'usage : {{USAGE_SITUATION}}

# Méthode
1. Repère ce qui changera à chaque usage.
2. Nomme chaque variable en majuscules et explique-la.
3. Donne une valeur d'exemple et une valeur interdite.
4. Ajoute un contrôle des variables vides au début.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Modèle, dictionnaire des variables, exemple rempli.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Template, variable dictionary, filled example.

**FR.** Modèle, dictionnaire des variables, exemple rempli.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `{{PERIOD}}`: month as YYYY-MM. Forbidden: "last month".

**FR.** `{{PERIOD}}` : mois au format AAAA-MM. Interdit : « le mois dernier ».

## VALIDATION · VALIDATION

**EN.** Another person fills in the template without calling you.

**FR.** Une autre personne remplit le modèle sans vous appeler.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating fifteen variables.
- Leaving a customer name in the fixed text.

**FR**

- Créer quinze variables.
- Laisser un nom de client dans le texte fixe.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Beyond six variables, split into two templates.
>
> **FR.** Au-delà de six variables, coupez en deux modèles.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-006](../../05-Power-Query/prompts/GR-PQ-006.md) · Write a documented custom M function · Écrire une fonction M personnalisée et documentée
- [GR-ENG-020](GR-ENG-020.md) · Document a prompt for a team · Documenter un prompt pour une équipe
- [GR-DAX-030](../../06-DAX/prompts/GR-DAX-030.md) · Convert measures into reusable DAX functions · Convertir des mesures en fonctions DAX réutilisables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
