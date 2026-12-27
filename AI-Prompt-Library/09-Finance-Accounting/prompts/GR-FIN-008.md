# GR-FIN-008 · Prepare a closing checklist

### Préparer la liste de contrôle de clôture

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-008)

| Field | Value |
|---|---|
| **ID** | GR-FIN-008 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Organise the monthly close with tasks, evidence and order.

**FR.** Organiser la clôture mensuelle avec tâches, preuves et ordre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Organise the monthly close with tasks, evidence and order.

# Data supplied
- Closing date: {{CLOSING_DATE}}
- Team skills: {{TEAM_SKILLS}}
- Known issues: {{KNOWN_ISSUES}}

# Method
1. List tasks by cycle: bank, sales, purchases, payroll, inventory, fixed assets.
2. Order by dependency.
3. Give owner, deadline and evidence.
4. Add a check for each issue in {{KNOWN_ISSUES}}.

# Rules
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table by working day, expected evidence, stop points.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste financier et comptable méthodique.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Organiser la clôture mensuelle avec tâches, preuves et ordre.

# Données fournies
- Date de clôture : {{CLOSING_DATE}}
- Compétences de l'équipe : {{TEAM_SKILLS}}
- Problèmes connus : {{KNOWN_ISSUES}}

# Méthode
1. Liste les tâches par cycle : banque, ventes, achats, paie, stocks, immobilisations.
2. Ordonne selon les dépendances.
3. Donne responsable, échéance et preuve.
4. Ajoute un contrôle pour chaque problème de {{KNOWN_ISSUES}}.

# Règles
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau par jour ouvré, preuve attendue, points d'arrêt.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table by working day, expected evidence, stop points.

**FR.** Tableau par jour ouvré, preuve attendue, points d'arrêt.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Day 2: signed bank reconciliation. Without it, day 3 does not start.

**FR.** Jour 2 : rapprochement bancaire signé. Sans lui, le jour 3 ne commence pas.

## VALIDATION · VALIDATION

**EN.** Each task leaves a trace that can be consulted.

**FR.** Chaque tâche laisse une trace consultable.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Ticking without evidence.
- Keeping tasks that became useless.

**FR**

- Cocher sans preuve.
- Garder des tâches devenues inutiles.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Record each task's finish time. The bottleneck shows after two closes.
>
> **FR.** Notez l'heure de fin de chaque tâche. Le goulot apparaît en deux clôtures.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-011](../../17-Automation/prompts/GR-AUT-011.md) · Plan an automated monthly close · Planifier une clôture mensuelle automatisée
- [GR-XLS-060](../../04-Excel/prompts/GR-XLS-060.md) · Make a checklist that manages itself · Faire une liste de contrôle qui se pilote
- [GR-GEN-018](../../01-General-AI/prompts/GR-GEN-018.md) · Plan a realistic working week · Planifier une semaine de travail réaliste

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
