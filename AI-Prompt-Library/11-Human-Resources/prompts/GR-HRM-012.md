# GR-HRM-012 · Check HR data before analysis

### Contrôler des données RH avant analyse

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-012)

| Field | Value |
|---|---|
| **ID** | GR-HRM-012 |
| **CATEGORY** | Human Resources · Act and support |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Spot date inconsistencies, duplicates and incomplete clock records.

**FR.** Repérer incohérences de dates, doublons et pointages incomplets.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{HEADCOUNT_DATA}}` | Anonymised headcount data | Données d'effectif anonymisées | department;contract;hire;leave · service;contrat;entrée;départ |
| `{{ABSENCE_DATA}}` | Anonymised absence data | Données d'absence anonymisées | department;start;end;reason · service;début;fin;motif |
| `{{WORK_RULES}}` | Work rules | Règles de travail | Monday to Friday, 8 am to 6 pm · Lundi à vendredi, 8 h à 18 h |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot date inconsistencies, duplicates and incomplete clock records.

# Data supplied
- Anonymised headcount data: {{HEADCOUNT_DATA}}
- Anonymised absence data: {{ABSENCE_DATA}}
- Work rules: {{WORK_RULES}}

# Method
1. Check hire and leave dates.
2. Look for absences outside the contract and overlaps.
3. Spot clock records without exit.
4. Suggest the question to ask, without correcting.

# Rules
- Keep fictitious employee numbers only and restrict access to the result.
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of rule, failing rows, question, effect on indicators.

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
Repérer incohérences de dates, doublons et pointages incomplets.

# Données fournies
- Données d'effectif anonymisées : {{HEADCOUNT_DATA}}
- Données d'absence anonymisées : {{ABSENCE_DATA}}
- Règles de travail : {{WORK_RULES}}

# Méthode
1. Contrôle dates d'entrée et de départ.
2. Cherche absences hors contrat et chevauchements.
3. Repère pointages sans sortie.
4. Propose la question à poser, sans corriger.

# Règles
- Garde uniquement des matricules fictifs et limite l'accès au résultat.
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table règle, lignes en échec, question, effet sur les indicateurs.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of rule, failing rows, question, effect on indicators.

**FR.** Table règle, lignes en échec, question, effet sur les indicateurs.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** EMP010 and EMP011: absence after the leave date. EMP003, EMP013 and EMP022: entry without exit.

**FR.** EMP010 et EMP011 : absence après la date de départ. EMP003, EMP013 et EMP022 : entrée sans sortie.

## VALIDATION · VALIDATION

**EN.** Redo the absence rate with and without these rows.

**FR.** Refaites le taux d'absence avec et sans ces lignes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Filling missing hours with an average.
- Assuming cheating before forgetting.

**FR**

- Remplir les heures manquantes par une moyenne.
- Croire à une tricherie avant l'oubli.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A missing clock-out is almost always an oversight. Just ask.
>
> **FR.** Un pointage oublié est presque toujours un oubli. Demandez simplement.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-052](../../04-Excel/prompts/GR-XLS-052.md) · Analyse time clock records · Analyser des pointages
- [GR-HRM-006](GR-HRM-006.md) · Build an HR dashboard · Construire un tableau de bord social
- [GR-SQL-010](../../07-SQL/prompts/GR-SQL-010.md) · Find missing records between two tables · Trouver les enregistrements manquants entre deux tables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
