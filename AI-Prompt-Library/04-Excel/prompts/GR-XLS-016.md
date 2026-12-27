# GR-XLS-016 · Create an automatic calendar or schedule

### Créer un calendrier ou planning automatique

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-016)

| Field | Value |
|---|---|
| **ID** | GR-XLS-016 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Generate a monthly schedule that updates when the month changes.

**FR.** Générer un planning mensuel qui se met à jour quand on change le mois.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SCHEDULE_RULES}}` | Schedule rules | Règles de calendrier | 3rd of the month at 7 am, except weekends · Le 3 du mois à 7 h, sauf week-end |
| `{{WEEKEND_RULE}}` | Weekend rule | Règle de week-end | Saturday and Sunday · Samedi et dimanche |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Generate a monthly schedule that updates when the month changes.

# Data supplied
- Schedule rules: {{SCHEDULE_RULES}}
- Weekend rule: {{WEEKEND_RULE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Generate the days of the chosen month.
2. Mark weekends using {{WEEKEND_RULE}} and holidays.
3. Apply {{SCHEDULE_RULES}} through conditional formatting.
4. Add totals per person and per day.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, formatting rules, sheet layout.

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
Générer un planning mensuel qui se met à jour quand on change le mois.

# Données fournies
- Règles de calendrier : {{SCHEDULE_RULES}}
- Règle de week-end : {{WEEKEND_RULE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Génère les jours du mois choisi.
2. Marque week-ends selon {{WEEKEND_RULE}} et jours fériés.
3. Applique {{SCHEDULE_RULES}} par mise en forme conditionnelle.
4. Ajoute les totaux par personne et par jour.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, règles de mise en forme, plan de la feuille.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, formatting rules, sheet layout.

**FR.** Formules, règles de mise en forme, plan de la feuille.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=SEQUENCE(1,DAY(EOMONTH(B1,0)),B1)` creates a row of 28 to 31 dates.

**FR.** `=SEQUENCE(1;JOUR(FIN.MOIS(B1;0));B1)` crée une ligne de 28 à 31 dates.

## VALIDATION · VALIDATION

**EN.** Test February in a leap year.

**FR.** Testez février d'une année bissextile.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Colouring cells by hand.
- Forgetting to clear days 29 to 31.

**FR**

- Coder les couleurs à la main.
- Oublier d'effacer les jours 29 à 31.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SEQUENCE | SEQUENCE | Excel 2021, Microsoft 365 | ROW() filled down · LIGNE() recopiée vers le bas |
| EOMONTH | FIN.MOIS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Separate entry and display: a base of rows, a computed schedule.
>
> **FR.** Séparez saisie et affichage : une base de lignes, un planning calculé.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-014](GR-XLS-014.md) · Compute delays in working days · Calculer des délais en jours ouvrés
- [GR-XPB-021](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-021.md) · Replace complex conditional formatting · Remplacer une mise en forme conditionnelle complexe
- [GR-PQ-010](../../05-Power-Query/prompts/GR-PQ-010.md) · Generate a full dynamic calendar · Générer un calendrier dynamique complet

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
