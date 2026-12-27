# GR-HRM-008 · Prepare a structured hiring interview

### Préparer un entretien de recrutement structuré

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-008)

| Field | Value |
|---|---|
| **ID** | GR-HRM-008 |
| **CATEGORY** | Human Resources · Act and support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Ask everyone the same questions and record evidence.

**FR.** Poser les mêmes questions à tous et noter des preuves.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{JOB_DESCRIPTION}}` | Job description | Description du poste | Data analyst, team of 4 · Analyste de données, équipe de 4 |
| `{{ROLE_REQUIREMENTS}}` | Role requirements | Exigences du poste | Power BI level 3, communication level 2 · Power BI niveau 3, communication niveau 2 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Ask everyone the same questions and record evidence.

# Data supplied
- Job description: {{JOB_DESCRIPTION}}
- Role requirements: {{ROLE_REQUIREMENTS}}

# Method
1. Choose four decisive skills.
2. Write two questions per skill about past facts.
3. Describe a weak, fair and strong answer.
4. Plan the practical exercise and time for the candidate.

# Rules
- No question about private life. The decision stays human.
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Timed guide, grid, exercise, fairness instructions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable RH attentif à l'équité et à la confidentialité.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Poser les mêmes questions à tous et noter des preuves.

# Données fournies
- Description du poste : {{JOB_DESCRIPTION}}
- Exigences du poste : {{ROLE_REQUIREMENTS}}

# Méthode
1. Choisis quatre compétences décisives.
2. Écris deux questions par compétence, sur des faits passés.
3. Décris une réponse faible, correcte, forte.
4. Prévois l'exercice pratique et le temps du candidat.

# Règles
- Aucune question sur la vie privée. La décision reste humaine.
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Guide minuté, grille, exercice, consignes d'équité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Timed guide, grid, exercise, fairness instructions.

**FR.** Guide minuté, grille, exercice, consignes d'équité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Tell me about an error in a report you had sent. What did you do next?"

**FR.** « Racontez une erreur dans un rapport que vous aviez envoyé. Qu'avez-vous fait ensuite ? »

## VALIDATION · VALIDATION

**EN.** Two interviewers score separately before talking.

**FR.** Deux intervieweurs notent séparément avant de parler.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Improvising.
- Mistaking fluency for competence.

**FR**

- Improviser.
- Confondre aisance à l'oral et compétence.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Record the evidence, not the impression. "Nice" is not evidence.
>
> **FR.** Notez la preuve, pas l'impression. « Sympathique » n'est pas une preuve.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-009](../../19-Training-Education/prompts/GR-TRN-009.md) · Prepare for a job interview · Préparer un entretien d'embauche
- [GR-GEN-020](../../01-General-AI/prompts/GR-GEN-020.md) · Prepare questions for an expert interview · Préparer des questions pour un entretien d'expert
- [GR-TRN-003](../../19-Training-Education/prompts/GR-TRN-003.md) · Create an exercise with data and answers · Créer un exercice avec données et corrigé

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
