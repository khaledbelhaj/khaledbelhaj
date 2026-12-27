# GR-AUT-012 · Compute the real gain of an automation

### Calculer le gain réel d'une automatisation

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-012)

| Field | Value |
|---|---|
| **ID** | GR-AUT-012 |
| **CATEGORY** | Excel Automation · Reporting processes |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Digital transformation, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Decide whether an automation is worth its cost, upkeep included.

**FR.** Décider si une automatisation vaut son coût, entretien compris.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TIME_SPENT}}` | Time spent | Temps passé | 6 hours a month · 6 heures par mois |
| `{{AUTOMATION_COST}}` | Automation cost | Coût de l'automatisation | 3 days to build, 1 hour a month · 3 jours de création, 1 heure par mois |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide whether an automation is worth its cost, upkeep included.

# Data supplied
- Time spent: {{TIME_SPENT}}
- Automation cost: {{AUTOMATION_COST}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Compute current yearly time, corrections included.
2. Add design, training and upkeep from {{AUTOMATION_COST}}.
3. Give payback time under three assumptions.
4. List non-measurable gains without turning them into money.

# Rules
- Do not present any gain as certain: these are assumptions.
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Cost and time table, payback in three cases, recommendation.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es développeur bureautique prudent, qui teste sur une copie.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Décider si une automatisation vaut son coût, entretien compris.

# Données fournies
- Temps passé : {{TIME_SPENT}}
- Coût de l'automatisation : {{AUTOMATION_COST}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Calcule le temps annuel actuel, corrections comprises.
2. Ajoute conception, formation et entretien depuis {{AUTOMATION_COST}}.
3. Donne le délai de retour en trois hypothèses.
4. Cite les gains non chiffrables sans les transformer en argent.

# Règles
- N'annonce aucun gain comme acquis : ce sont des hypothèses.
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des coûts et temps, retour en trois cas, recommandation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Cost and time table, payback in three cases, recommendation.

**FR.** Tableau des coûts et temps, retour en trois cas, recommandation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 60 h saved a year, 45 h of design, 10 h of upkeep: payback in 11 months, not 9.

**FR.** 60 h par an gagnées, 45 h de conception, 10 h d'entretien : retour en 11 mois, pas en 9.

## VALIDATION · VALIDATION

**EN.** Measure again three months after go-live.

**FR.** Remesurez trois mois après la mise en service.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting upkeep.
- Counting as savings time that is not reassigned.

**FR**

- Oublier l'entretien.
- Compter comme économie un temps qui n'est pas réaffecté.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Count avoided errors too, with a real example from last year.
>
> **FR.** Comptez aussi les erreurs évitées, avec un exemple réel de l'an passé.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRJ-010](../../22-Project-Management/prompts/GR-PRJ-010.md) · Estimate an internal project's return · Estimer la rentabilité d'un projet interne
- [GR-AGT-016](../../16-AI-Agents/prompts/GR-AGT-016.md) · Decide whether an agent is needed · Décider si un agent est nécessaire
- [GR-BIN-007](../../23-Business-Intelligence/prompts/GR-BIN-007.md) · Measure the value of a BI project · Mesurer la valeur d'un projet décisionnel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
