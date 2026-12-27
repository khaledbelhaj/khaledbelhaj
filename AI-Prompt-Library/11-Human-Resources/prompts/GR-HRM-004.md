# GR-HRM-004 · Analyse headcount and needs

### Analyser les effectifs et les besoins

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-004)

| Field | Value |
|---|---|
| **ID** | GR-HRM-004 |
| **CATEGORY** | Human Resources · Measure and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Project headcount with joiners, leavers and workload.

**FR.** Projeter l'effectif avec entrées, départs et charge de travail.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{HEADCOUNT_DATA}}` | Anonymised headcount data | Données d'effectif anonymisées | department;contract;hire;leave · service;contrat;entrée;départ |
| `{{ACTIVITY_DRIVERS}}` | Activity drivers | Facteurs d'activité | Number of parcels, opening hours · Nombre de colis, heures ouvertes |
| `{{SCENARIO_ASSUMPTIONS}}` | Scenario assumptions | Hypothèses de scénarios | Cautious −5%, central 0, high +4% · Prudent −5 %, central 0, haut +4 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Project headcount with joiners, leavers and workload.

# Data supplied
- Anonymised headcount data: {{HEADCOUNT_DATA}}
- Activity drivers: {{ACTIVITY_DRIVERS}}
- Scenario assumptions: {{SCENARIO_ASSUMPTIONS}}

# Method
1. Start from present headcount in full-time equivalent.
2. Add known departures and signed hires.
3. Compare with expected workload.
4. Suggest three answers: hire, train, reorganise.

# Rules
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Monthly projection, workload gap, options, assumptions.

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
Projeter l'effectif avec entrées, départs et charge de travail.

# Données fournies
- Données d'effectif anonymisées : {{HEADCOUNT_DATA}}
- Facteurs d'activité : {{ACTIVITY_DRIVERS}}
- Hypothèses de scénarios : {{SCENARIO_ASSUMPTIONS}}

# Méthode
1. Pars de l'effectif présent, en équivalent temps plein.
2. Ajoute départs connus et recrutements signés.
3. Compare avec la charge prévue.
4. Propose trois réponses : recruter, former, réorganiser.

# Règles
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Projection mensuelle, écart de charge, options, hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Monthly projection, workload gap, options, assumptions.

**FR.** Projection mensuelle, écart de charge, options, hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 142 present at end of 2025. Support: 25, against 35 records over the year.

**FR.** 142 présents fin 2025. Support : 25, contre 35 fiches au total sur l'année.

## VALIDATION · VALIDATION

**EN.** The total equals payroll for the same month.

**FR.** Le total égale celui de la paie du même mois.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Confusing people and full-time equivalents.
- Counting signed offers as certain arrivals.

**FR**

- Confondre personnes et équivalents temps plein.
- Compter les offres signées comme des arrivées certaines.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Record the date a new hire is fully productive, not just the hiring date.
>
> **FR.** Notez la date où le recruté sera pleinement autonome, pas seulement sa date d'embauche.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-054](../../04-Excel/prompts/GR-XLS-054.md) · Create a simple project tracker · Créer un suivi de projet simple
- [GR-XPB-027](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-027.md) · Estimate an Excel to Power BI migration · Chiffrer une migration Excel vers Power BI
- [GR-XPB-039](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-039.md) · Migrate an HR dashboard from Excel to Power BI · Migrer un tableau de bord RH d'Excel vers Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
