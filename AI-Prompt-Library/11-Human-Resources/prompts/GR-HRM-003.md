# GR-HRM-003 · Build a skills map

### Établir une cartographie des compétences

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-003)

| Field | Value |
|---|---|
| **ID** | GR-HRM-003 |
| **CATEGORY** | Human Resources · Measure and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Compare current and expected levels to guide training.

**FR.** Comparer niveaux actuels et attendus pour orienter les formations.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SKILLS_DATA}}` | Skills data | Données de compétences | department;skill;current;target · service;compétence;actuel;cible |
| `{{ROLE_REQUIREMENTS}}` | Role requirements | Exigences du poste | Power BI level 3, communication level 2 · Power BI niveau 3, communication niveau 2 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare current and expected levels to guide training.

# Data supplied
- Skills data: {{SKILLS_DATA}}
- Role requirements: {{ROLE_REQUIREMENTS}}

# Method
1. Define each level by an observable action.
2. Compute the gap by skill and department.
3. Spot skills held by a single person.
4. Rank needs by effect on the business.

# Rules
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Scale, matrix by department, fragile points, priorities.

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
Comparer niveaux actuels et attendus pour orienter les formations.

# Données fournies
- Données de compétences : {{SKILLS_DATA}}
- Exigences du poste : {{ROLE_REQUIREMENTS}}

# Méthode
1. Définis chaque niveau par une action observable.
2. Calcule l'écart par compétence et par service.
3. Repère les compétences portées par une seule personne.
4. Classe les besoins selon effet sur l'activité.

# Règles
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Échelle, matrice par service, points de fragilité, priorités.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Scale, matrix by department, fragile points, priorities.

**FR.** Échelle, matrice par service, points de fragilité, priorités.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Power BI: average gap 1.2, of which 1.9 in IT. 24 people out of 60 two levels or more from target.

**FR.** Power BI : écart moyen de 1,2, dont 1,9 en informatique. 24 personnes sur 60 à deux niveaux ou plus de la cible.

## VALIDATION · VALIDATION

**EN.** Two assessors give the same score to the same work.

**FR.** Deux évaluateurs donnent la même note au même travail.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Scoring 1 to 5 without defining levels.
- Using the map to punish.

**FR**

- Noter de 1 à 5 sans définir les niveaux.
- Utiliser la carte pour sanctionner.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with skills only one person has. That is the real risk.
>
> **FR.** Commencez par les compétences qu'une seule personne possède. C'est là le vrai risque.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-001](../../19-Training-Education/prompts/GR-TRN-001.md) · Write measurable learning objectives · Écrire des objectifs pédagogiques mesurables
- [GR-BIN-003](../../23-Business-Intelligence/prompts/GR-BIN-003.md) · Choose a BI architecture · Choisir une architecture décisionnelle
- [GR-PBI-007](../../03-Power-BI/prompts/GR-PBI-007.md) · Create dimensions shared across reports · Créer des dimensions communes à plusieurs rapports

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
