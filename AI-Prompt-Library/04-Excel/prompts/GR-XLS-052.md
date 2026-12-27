# GR-XLS-052 · Analyse time clock records

### Analyser des pointages

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-052)

| Field | Value |
|---|---|
| **ID** | GR-XLS-052 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Compute hours worked, late arrivals and missing records, night shifts included.

**FR.** Calculer heures travaillées, retards et oublis, équipes de nuit comprises.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{WORK_RULES}}` | Work rules | Règles de travail | Monday to Friday, 8 am to 6 pm · Lundi à vendredi, 8 h à 18 h |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compute hours worked, late arrivals and missing records, night shifts included.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Work rules: {{WORK_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Convert times to Excel values.
2. Compute duration with break and midnight crossing.
3. Apply {{WORK_RULES}}: tolerance, rounding, overtime.
4. List incomplete records without filling them.

# Rules
- Analyse by team first; any individual use must comply with applicable law.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, team summary, missing list.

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
Calculer heures travaillées, retards et oublis, équipes de nuit comprises.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles de travail : {{WORK_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Convertis les heures en valeurs Excel.
2. Calcule la durée avec pause et passage de minuit.
3. Applique {{WORK_RULES}} : tolérance, arrondi, heures supplémentaires.
4. Liste les pointages incomplets sans les compléter.

# Règles
- Analyse par équipe d'abord ; tout usage individuel doit respecter le droit applicable.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, synthèse par équipe, liste d'oublis.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, team summary, missing list.

**FR.** Formules, synthèse par équipe, liste d'oublis.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=MOD(D2-C2,1)*24` gives 8 for 22:00 to 06:00.

**FR.** `=MOD(D2-C2;1)*24` donne 8 pour 22:00 à 06:00.

## VALIDATION · VALIDATION

**EN.** Test a night shift and a record without an exit.

**FR.** Testez un poste de nuit et un pointage sans sortie.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Adding hours formatted hh:mm beyond 24 h.
- Replacing a missing record with the scheduled time.

**FR**

- Additionner des heures au format hh:mm au-delà de 24 h.
- Remplacer un oubli par l'horaire théorique.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| MOD | MOD | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Use format [h]:mm for totals. Otherwise 26 hours show as 2:00.
>
> **FR.** Format [h]:mm pour les totaux. Sinon, 26 heures s'affichent 2:00.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-012](../../11-Human-Resources/prompts/GR-HRM-012.md) · Check HR data before analysis · Contrôler des données RH avant analyse
- [GR-SQL-010](../../07-SQL/prompts/GR-SQL-010.md) · Find missing records between two tables · Trouver les enregistrements manquants entre deux tables
- [GR-PRO-006](../../13-Procurement/prompts/GR-PRO-006.md) · Analyse actual delivery lead times · Analyser les délais de livraison réels

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
