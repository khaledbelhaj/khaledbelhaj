# GR-CTL-005 · Write a useful management comment

### Écrire un commentaire de gestion utile

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-005)

| Field | Value |
|---|---|
| **ID** | GR-CTL-005 |
| **CATEGORY** | Management Control · Budget and variances |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Turn a variance table into text that helps act.

**FR.** Transformer un tableau d'écarts en texte qui aide à agir.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VARIANCE_TABLE}}` | Variance table | Tableau des écarts | account;budget;actual;variance · nature;budget;réalisé;écart |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn a variance table into text that helps act.

# Data supplied
- Variance table: {{VARIANCE_TABLE}}
- Target audience: {{TARGET_AUDIENCE}}
- Known events: {{KNOWN_EVENTS}}

# Method
1. Start with the conclusion.
2. Write per variance: what, how much, why, so what.
3. Separate one-off from lasting.
4. Name one action with owner and date.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
120 words at most, three variances, one action.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es contrôleur de gestion qui relie chaque écart à une action.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Transformer un tableau d'écarts en texte qui aide à agir.

# Données fournies
- Tableau des écarts : {{VARIANCE_TABLE}}
- Public visé : {{TARGET_AUDIENCE}}
- Événements connus : {{KNOWN_EVENTS}}

# Méthode
1. Commence par la conclusion.
2. Écris par écart : quoi, combien, pourquoi, et alors.
3. Distingue ponctuel et durable.
4. Nomme une action avec responsable et date.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
120 mots au plus, trois écarts, une action.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** 120 words at most, three variances, one action.

**FR.** 120 mots au plus, trois écarts, une action.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Advertising: +22,311, lasting. The contract exceeds budget every month. Renegotiate before 15 March."

**FR.** « Publicité : +22 311, durable. Le contrat dépasse le budget chaque mois. Renégocier avant le 15 mars. »

## VALIDATION · VALIDATION

**EN.** Remove the figures: does the text still say something?

**FR.** Retirez les chiffres : le texte dit-il encore quelque chose ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "variance due to higher spending".
- Commenting on twelve lines.

**FR**

- Écrire « écart dû à une hausse des dépenses ».
- Commenter douze lignes.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If your sentence would work unchanged next month, delete it.
>
> **FR.** Si votre phrase peut servir le mois prochain sans changement, effacez-la.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-085](../../04-Excel/prompts/GR-XLS-085.md) · Write the monthly comment for an Excel report · Rédiger le commentaire mensuel d'un reporting Excel
- [GR-AGT-004](../../16-AI-Agents/prompts/GR-AGT-004.md) · Management controller agent · Agent contrôleur de gestion
- [GR-VIZ-014](../../20-Data-Visualization/prompts/GR-VIZ-014.md) · Design a variance analysis page · Concevoir une page d'analyse d'écarts

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
