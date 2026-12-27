# GR-AUT-011 · Plan an automated monthly close

### Planifier une clôture mensuelle automatisée

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-011)

| Field | Value |
|---|---|
| **ID** | GR-AUT-011 |
| **CATEGORY** | Excel Automation · Reporting processes |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Manager, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Organise tasks, dependencies and checks for a partly automated close.

**FR.** Organiser tâches, dépendances et contrôles d'une clôture partiellement automatisée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TASK_LIST}}` | Task list | Liste des tâches | Check the budget (2 h), call S09 (30 min) · Contrôler le budget (2 h), appeler S09 (30 min) |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Organise tasks, dependencies and checks for a partly automated close.

# Data supplied
- Task list: {{TASK_LIST}}
- Closing date: {{CLOSING_DATE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Order {{TASK_LIST}} in working days from {{CLOSING_DATE}}.
2. Find the critical path.
3. For each task say: manual, assisted, automatic, with its check.
4. Plan the scenario where automation fails.

# Rules
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Calendar D+1 to D+n, owners, checks, fallback plan.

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
Organiser tâches, dépendances et contrôles d'une clôture partiellement automatisée.

# Données fournies
- Liste des tâches : {{TASK_LIST}}
- Date de clôture : {{CLOSING_DATE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Ordonne {{TASK_LIST}} en jours ouvrés depuis {{CLOSING_DATE}}.
2. Repère le chemin critique.
3. Indique pour chaque tâche : manuelle, assistée, automatique, avec son contrôle.
4. Prévois le scénario où l'automatisation échoue.

# Règles
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Calendrier J+1 à J+n, responsables, contrôles, plan de secours.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Calendar D+1 to D+n, owners, checks, fallback plan.

**FR.** Calendrier J+1 à J+n, responsables, contrôles, plan de secours.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** D+2, 9 am: automatic bank import. Check: balance. Fallback: manual import before 11 am.

**FR.** J+2, 9 h : import bancaire automatique. Contrôle : solde. Secours : import manuel avant 11 h.

## VALIDATION · VALIDATION

**EN.** The fallback plan has been rehearsed once.

**FR.** Le plan de secours a été joué une fois.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Automating with nobody watching.
- Forgetting public holidays.

**FR**

- Automatiser sans personne pour surveiller.
- Oublier les jours fériés.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Every automation needs a name and a deadline.
>
> **FR.** Chaque automatisation a besoin d'un nom et d'une heure limite.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-008](../../09-Finance-Accounting/prompts/GR-FIN-008.md) · Prepare a closing checklist · Préparer la liste de contrôle de clôture
- [GR-PRJ-003](../../22-Project-Management/prompts/GR-PRJ-003.md) · Build a schedule with a critical path · Construire un planning avec chemin critique
- [GR-XPB-015](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-015.md) · Design a fully automated reporting solution · Concevoir un reporting entièrement automatisé

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
