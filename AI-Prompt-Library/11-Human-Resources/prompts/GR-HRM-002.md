# GR-HRM-002 · Understand staff turnover

### Comprendre le taux de départ

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-002)

| Field | Value |
|---|---|
| **ID** | GR-HRM-002 |
| **CATEGORY** | Human Resources · Measure and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Locate departures and separate chosen from imposed.

**FR.** Localiser les départs et distinguer choisis et subis.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{HEADCOUNT_DATA}}` | Anonymised headcount data | Données d'effectif anonymisées | department;contract;hire;leave · service;contrat;entrée;départ |
| `{{LEAVER_DATA}}` | Anonymised leaver data | Données de départ anonymisées | department;tenure;reason · service;ancienneté;motif |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Locate departures and separate chosen from imposed.

# Data supplied
- Anonymised headcount data: {{HEADCOUNT_DATA}}
- Anonymised leaver data: {{LEAVER_DATA}}
- Period: {{DATE_RANGE}}

# Method
1. Compute the rate on average headcount by department.
2. Separate contract type, tenure and reason if known.
3. Compare with the average excluding the department concerned.
4. Write five questions for exit interviews.

# Rules
- Do not identify anyone or predict an individual's departure.
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rate, location, tenure at departure, questions, limits.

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
Localiser les départs et distinguer choisis et subis.

# Données fournies
- Données d'effectif anonymisées : {{HEADCOUNT_DATA}}
- Données de départ anonymisées : {{LEAVER_DATA}}
- Période : {{DATE_RANGE}}

# Méthode
1. Calcule le taux sur effectif moyen, par service.
2. Sépare type de contrat, ancienneté et motif si connus.
3. Compare avec la moyenne sans le service concerné.
4. Écris cinq questions pour les entretiens de départ.

# Règles
- N'identifie personne et ne prédis pas le départ d'un individu.
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Taux, localisation, ancienneté au départ, questions, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rate, location, tenure at departure, questions, limits.

**FR.** Taux, localisation, ancienneté au départ, questions, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Support 35.1%, i.e. 10 leavers. IT 10.5%, Production 7.8%. The problem is local.

**FR.** Support 35,1 %, soit 10 départs. Informatique 10,5 %, Production 7,8 %. Le problème est local.

## VALIDATION · VALIDATION

**EN.** Opening headcount + joiners − leavers = closing headcount.

**FR.** Effectif initial + entrées − départs = effectif final.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Launching a general bonus for a local problem.
- Concluding on three departures.

**FR**

- Lancer une prime générale pour un problème local.
- Conclure sur trois départs.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Interview those who stay. They know why the others left.
>
> **FR.** Interrogez ceux qui restent. Ils savent pourquoi les autres sont partis.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-004](GR-HRM-004.md) · Analyse headcount and needs · Analyser les effectifs et les besoins
- [GR-CTL-010](../../10-Management-Control/prompts/GR-CTL-010.md) · Analyse a cost centre · Analyser les coûts d'un centre de responsabilité
- [GR-DAX-028](../../06-DAX/prompts/GR-DAX-028.md) · Convert currencies without distorting trends · Convertir des devises sans fausser les tendances

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
