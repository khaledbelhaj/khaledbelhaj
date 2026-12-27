# GR-HRM-010 · Prepare an annual review

### Préparer un entretien annuel

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-010)

| Field | Value |
|---|---|
| **ID** | GR-HRM-010 |
| **CATEGORY** | Human Resources · Act and support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Run a balanced review based on observed facts.

**FR.** Conduire un entretien équilibré, fondé sur des faits observés.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OBSERVED_FACTS}}` | Observed facts | Faits observés | In March, report taken over in two days · En mars, rapport repris en deux jours |
| `{{PAST_COMMITMENTS}}` | Past commitments | Engagements précédents | 80% on time in June · 80 % à l'heure en juin |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Run a balanced review based on observed facts.

# Data supplied
- Observed facts: {{OBSERVED_FACTS}}
- Past commitments: {{PAST_COMMITMENTS}}
- Team skills: {{TEAM_SKILLS}}

# Method
1. Group facts by objective, positive and negative.
2. Check that the whole year is covered.
3. Prepare open questions and a possible disagreement.
4. Suggest two objectives and the support the manager will give.

# Rules
- Remove the person's name before using the tool.
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Interview outline, facts, questions, mutual commitments.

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
Conduire un entretien équilibré, fondé sur des faits observés.

# Données fournies
- Faits observés : {{OBSERVED_FACTS}}
- Engagements précédents : {{PAST_COMMITMENTS}}
- Compétences de l'équipe : {{TEAM_SKILLS}}

# Méthode
1. Regroupe les faits par objectif, positifs et négatifs.
2. Vérifie que l'année entière est couverte.
3. Prépare questions ouvertes et point de désaccord possible.
4. Propose deux objectifs et l'aide que le manager apportera.

# Règles
- Retire le nom de la personne avant d'utiliser l'outil.
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trame d'entretien, faits, questions, engagements réciproques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Interview outline, facts, questions, mutual commitments.

**FR.** Trame d'entretien, faits, questions, engagements réciproques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "In March you took over the report in two days. In October, three went out without review."

**FR.** « En mars, tu as repris le rapport en deux jours. En octobre, trois envois sont partis sans relecture. »

## VALIDATION · VALIDATION

**EN.** No fact comes as a surprise to the person.

**FR.** Aucun fait n'est une surprise pour la personne.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Judging on the last three weeks.
- Letting AI write an unreviewed assessment.

**FR**

- Juger sur les trois dernières semaines.
- Laisser l'IA rédiger une appréciation non relue.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If a comment surprises the person, you said it too late.
>
> **FR.** Si une remarque surprend la personne, c'est que vous l'avez dite trop tard.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-010](../../13-Procurement/prompts/GR-PRO-010.md) · Prepare a supplier performance review · Préparer une revue de performance fournisseur
- [GR-AGT-014](../../16-AI-Agents/prompts/GR-AGT-014.md) · Meeting preparation agent · Agent de préparation de réunion
- [GR-GEN-020](../../01-General-AI/prompts/GR-GEN-020.md) · Prepare questions for an expert interview · Préparer des questions pour un entretien d'expert

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
