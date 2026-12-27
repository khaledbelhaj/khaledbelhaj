# GR-HRM-009 · Build an annual training plan

### Construire un plan de formation annuel

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-009)

| Field | Value |
|---|---|
| **ID** | GR-HRM-009 |
| **CATEGORY** | Human Resources · Act and support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Link training, real needs, budget and calendar.

**FR.** Relier formations, besoins réels, budget et calendrier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SKILLS_DATA}}` | Skills data | Données de compétences | department;skill;current;target · service;compétence;actuel;cible |
| `{{AVAILABLE_BUDGET}}` | Available budget | Budget disponible | 18 000 · 18 000 |
| `{{DEPARTMENT_NEEDS}}` | Department needs | Besoins des services | Sales: customer detail. Finance: monthly total · Ventes : détail client. Finance : total mensuel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Link training, real needs, budget and calendar.

# Data supplied
- Skills data: {{SKILLS_DATA}}
- Available budget: {{AVAILABLE_BUDGET}}
- Department needs: {{DEPARTMENT_NEEDS}}

# Method
1. Sort needs: mandatory, critical, development.
2. Check that training is the right answer.
3. Compare formats: internal, external, mentoring.
4. Schedule outside peaks and plan measurement.

# Rules
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Quarterly plan, cost, audience, measure, refused needs.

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
Relier formations, besoins réels, budget et calendrier.

# Données fournies
- Données de compétences : {{SKILLS_DATA}}
- Budget disponible : {{AVAILABLE_BUDGET}}
- Besoins des services : {{DEPARTMENT_NEEDS}}

# Méthode
1. Classe les besoins : obligatoire, critique, développement.
2. Vérifie que la formation est la bonne réponse.
3. Compare formats : interne, externe, tutorat.
4. Planifie hors pics d'activité et prévois la mesure.

# Règles
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan par trimestre, coût, public, mesure, besoins refusés.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Quarterly plan, cost, audience, measure, refused needs.

**FR.** Plan par trimestre, coût, public, mesure, besoins refusés.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Excel training for all": 17 people out of 60 two levels from target. Train them first.

**FR.** « Formation Excel pour tous » : 17 personnes sur 60 à deux niveaux de la cible. Les former, elles, en priorité.

## VALIDATION · VALIDATION

**EN.** Sum of costs, working time included, under budget.

**FR.** Somme des coûts, temps de travail compris, sous le budget.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Splitting the budget equally.
- Training when the problem is a broken tool.

**FR**

- Répartir le budget à égalité.
- Former quand le problème est un outil défaillant.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask: "with a good tool, would they still need training?".
>
> **FR.** Demandez : « avec un bon outil, auraient-ils encore besoin de formation ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-012](../../19-Training-Education/prompts/GR-TRN-012.md) · Measure the real effect of training · Mesurer l'effet réel d'une formation
- [GR-PRJ-003](../../22-Project-Management/prompts/GR-PRJ-003.md) · Build a schedule with a critical path · Construire un planning avec chemin critique
- [GR-XLS-046](../../04-Excel/prompts/GR-XLS-046.md) · Spread an annual budget by month · Répartir un budget annuel par mois

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
