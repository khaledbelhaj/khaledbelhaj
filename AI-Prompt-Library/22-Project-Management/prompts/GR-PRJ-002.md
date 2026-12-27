# GR-PRJ-002 · Break a project into deliverables

### Découper un projet en livrables

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-002)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-002 |
| **CATEGORY** | Project Management · Launch and plan |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Get a complete list of verifiable deliverables.

**FR.** Obtenir une liste complète de livrables vérifiables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROJECT_IDEA}}` | Project idea | Idée de projet | Close in 4 days instead of 9 · Clôturer en 4 jours au lieu de 9 |
| `{{CONTROL_POINTS}}` | Control points | Points de contrôle | Total equal to accounting · Total égal à la comptabilité |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a complete list of verifiable deliverables.

# Data supplied
- Project idea: {{PROJECT_IDEA}}
- Control points: {{CONTROL_POINTS}}
- Team skills: {{TEAM_SKILLS}}

# Method
1. Start from the final result and work back.
2. Name each deliverable with a noun, not a verb.
3. Give acceptance criterion, owner and dependency.
4. Check omissions: data, tests, training, handover.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Tree, acceptance table, likely omissions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es chef de projet expérimenté qui rend les risques visibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir une liste complète de livrables vérifiables.

# Données fournies
- Idée de projet : {{PROJECT_IDEA}}
- Points de contrôle : {{CONTROL_POINTS}}
- Compétences de l'équipe : {{TEAM_SKILLS}}

# Méthode
1. Pars du résultat final et remonte.
2. Nomme chaque livrable par un nom, pas par un verbe.
3. Donne critère d'acceptation, responsable et dépendance.
4. Vérifie les oublis : données, tests, formation, transfert.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Arborescence, tableau d'acceptation, oublis probables.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Tree, acceptance table, likely omissions.

**FR.** Arborescence, tableau d'acceptation, oublis probables.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Approved report: total equal to accounting for three months."

**FR.** « Rapport validé : total égal à la comptabilité sur trois mois. »

## VALIDATION · VALIDATION

**EN.** Each deliverable can be accepted or refused.

**FR.** Chaque livrable peut être accepté ou refusé.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "work on the data".
- Forgetting user training.

**FR**

- Écrire « travailler sur les données ».
- Oublier la formation des utilisateurs.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If you do not know how to reject it, it is not a deliverable.
>
> **FR.** Si vous ne savez pas comment le refuser, ce n'est pas un livrable.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-014](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-014.md) · Prepare acceptance testing for a migration · Préparer la recette fonctionnelle d'une migration
- [GR-XLS-007](../../04-Excel/prompts/GR-XLS-007.md) · Sum on several criteria · Totaliser selon plusieurs critères
- [GR-COP-006](../../15-Microsoft-Copilot/prompts/GR-COP-006.md) · Analyse a table with Copilot in Excel · Analyser un tableau avec Copilot dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
