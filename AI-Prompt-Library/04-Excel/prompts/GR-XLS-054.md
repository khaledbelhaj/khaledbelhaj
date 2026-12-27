# GR-XLS-054 · Create a simple project tracker

### Créer un suivi de projet simple

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-054)

| Field | Value |
|---|---|
| **ID** | GR-XLS-054 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Manager, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Track tasks, delays and weighted progress without dedicated software.

**FR.** Suivre tâches, retards et avancement pondéré sans logiciel dédié.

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
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Track tasks, delays and weighted progress without dedicated software.

# Data supplied
- Task list: {{TASK_LIST}}
- Closing date: {{CLOSING_DATE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Structure {{TASK_LIST}}: owner, start, end, workload, dependency.
2. Compute progress weighted by workload.
3. Flag delays at {{CLOSING_DATE}} and their effect on later tasks.
4. Add a Gantt with conditional formatting.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Structure, formulas, Gantt rule, summary.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Suivre tâches, retards et avancement pondéré sans logiciel dédié.

# Données fournies
- Liste des tâches : {{TASK_LIST}}
- Date de clôture : {{CLOSING_DATE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Structure {{TASK_LIST}} : responsable, début, fin, charge, dépendance.
2. Calcule l'avancement pondéré par la charge.
3. Signale les retards à {{CLOSING_DATE}} et leurs effets sur les tâches suivantes.
4. Ajoute un Gantt par mise en forme conditionnelle.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Structure, formules, règle du Gantt, synthèse.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Structure, formulas, Gantt rule, summary.

**FR.** Structure, formules, règle du Gantt, synthèse.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 9 of 10 tasks done, but the last weighs 60%: real progress is 40%, not 90%.

**FR.** 9 tâches finies sur 10, mais la dernière pèse 60 % : avancement réel 40 %, pas 90 %.

## VALIDATION · VALIDATION

**EN.** Total progress is recomputed by hand on three tasks.

**FR.** L'avancement total est recalculé à la main sur trois tâches.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting tasks instead of workload.
- Accepting "90% done" for four weeks.

**FR**

- Compter les tâches au lieu de leur charge.
- Accepter « 90 % fait » pendant quatre semaines.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMPRODUCT | SOMMEPROD | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Allow only 0, 50 and 100%. Arguments about 85% disappear.
>
> **FR.** N'autorisez que 0, 50 et 100 %. Les discussions sur 85 % disparaissent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-004](../../11-Human-Resources/prompts/GR-HRM-004.md) · Analyse headcount and needs · Analyser les effectifs et les besoins
- [GR-FIN-008](../../09-Finance-Accounting/prompts/GR-FIN-008.md) · Prepare a closing checklist · Préparer la liste de contrôle de clôture
- [GR-XPB-040](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-040.md) · Migrate a stock tracker to Power BI · Migrer un suivi de stock vers Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
