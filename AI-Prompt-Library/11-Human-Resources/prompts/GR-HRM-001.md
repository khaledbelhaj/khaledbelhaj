# GR-HRM-001 · Analyse absenteeism carefully

### Analyser l'absentéisme avec prudence

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-001)

| Field | Value |
|---|---|
| **ID** | GR-HRM-001 |
| **CATEGORY** | Human Resources · Measure and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Measure absence by group and look for work causes, not people.

**FR.** Mesurer l'absence par groupe et chercher des causes de travail, pas des personnes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ABSENCE_DATA}}` | Anonymised absence data | Données d'absence anonymisées | department;start;end;reason · service;début;fin;motif |
| `{{HEADCOUNT_DATA}}` | Anonymised headcount data | Données d'effectif anonymisées | department;contract;hire;leave · service;contrat;entrée;départ |
| `{{WORK_RULES}}` | Work rules | Règles de travail | Monday to Friday, 8 am to 6 pm · Lundi à vendredi, 8 h à 18 h |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure absence by group and look for work causes, not people.

# Data supplied
- Anonymised absence data: {{ABSENCE_DATA}}
- Anonymised headcount data: {{HEADCOUNT_DATA}}
- Work rules: {{WORK_RULES}}

# Method
1. Define what counts: exclude leave and training.
2. Compute days lost over workable days.
3. Compare length and frequency by department.
4. Suggest hypotheses linked to work organisation.

# Rules
- No individual health data, no group under ten people.
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rate, definition, comparison, hypotheses, cautions.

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
Mesurer l'absence par groupe et chercher des causes de travail, pas des personnes.

# Données fournies
- Données d'absence anonymisées : {{ABSENCE_DATA}}
- Données d'effectif anonymisées : {{HEADCOUNT_DATA}}
- Règles de travail : {{WORK_RULES}}

# Méthode
1. Définis ce qui compte : exclus congés et formation.
2. Calcule jours perdus sur jours travaillables.
3. Compare durée et fréquence par service.
4. Propose des hypothèses liées à l'organisation.

# Règles
- Aucune donnée de santé individuelle, aucun groupe de moins de dix personnes.
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Taux, définition, comparaison, hypothèses, prudence.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rate, definition, comparison, hypotheses, cautions.

**FR.** Taux, définition, comparaison, hypothèses, prudence.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Sick and unjustified: 1.2% of weekdays. Production 1.3%, Finance 0.7%.

**FR.** Maladie et injustifiées : 1,2 % des jours de semaine. Production 1,3 %, Finance 0,7 %.

## VALIDATION · VALIDATION

**EN.** The number of workable days is checked.

**FR.** Le nombre de jours travaillables est vérifié.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Mixing leave and sickness.
- Looking for "who" instead of "where" and "when".

**FR**

- Mélanger congés et maladie.
- Chercher « qui » au lieu de « où » et « quand ».

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Many short absences and few long ones: look at organisation first.
>
> **FR.** Beaucoup d'absences courtes et peu de longues : regardez l'organisation d'abord.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-012](../../19-Training-Education/prompts/GR-TRN-012.md) · Measure the real effect of training · Mesurer l'effet réel d'une formation
- [GR-XLS-051](../../04-Excel/prompts/GR-XLS-051.md) · Manage a leave tracker · Gérer un suivi des congés
- [GR-SCM-003](../../14-Supply-Chain/prompts/GR-SCM-003.md) · Analyse stock-outs · Analyser les ruptures de stock

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
