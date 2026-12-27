# GR-XLS-056 · Compute SLA compliance

### Calculer un respect de délai (SLA)

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-056)

| Field | Value |
|---|---|
| **ID** | GR-XLS-056 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Measure compliance with processing times in business hours.

**FR.** Mesurer le respect des délais de traitement en heures ouvrées.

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
Measure compliance with processing times in business hours.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Work rules: {{WORK_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Define start, end, pause and business hours from {{WORK_RULES}}.
2. Compute duration and status.
3. Exclude inconsistent dates and count them.
4. Summarise by category, priority and month.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, cross-table, exclusions, reading.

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
Mesurer le respect des délais de traitement en heures ouvrées.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles de travail : {{WORK_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis début, fin, pause et heures ouvrées selon {{WORK_RULES}}.
2. Calcule la durée et le statut.
3. Exclus les dates incohérentes et compte-les.
4. Synthétise par catégorie, priorité et mois.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, tableau croisé, exclusions, lecture.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, cross-table, exclusions, reading.

**FR.** Formules, tableau croisé, exclusions, lecture.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Technical tickets: 87.8% on time before September, 50% after. The overall 83% hides it.

**FR.** Tickets techniques : 87,8 % dans les délais avant septembre, 50 % après. Le taux global de 83 % le cache.

## VALIDATION · VALIDATION

**EN.** On time + late + excluded = all tickets.

**FR.** Traités à temps + en retard + exclus = tous les tickets.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Ignoring tickets still open and already late.
- Averaging widely spread durations instead of using the median.

**FR**

- Ignorer les tickets encore ouverts et déjà en retard.
- Moyenner des durées très étalées au lieu d'utiliser la médiane.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| COUNTIFS | NB.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| MEDIAN | MEDIANE | Excel 2016 or earlier | Available · Disponible |
| PERCENTILE.INC | CENTILE.INCLURE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Customer_Service.xlsx](../../datasets/Customer_Service.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Track the median and the 90th percentile. The average is falsely reassuring.
>
> **FR.** Suivez la médiane et le 9e décile. La moyenne rassure à tort.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-052](GR-XLS-052.md) · Analyse time clock records · Analyser des pointages
- [GR-CTL-008](../../10-Management-Control/prompts/GR-CTL-008.md) · Measure the productivity of an activity · Mesurer la productivité d'une activité
- [GR-ADV-003](../../27-Advanced-Use-Cases/prompts/GR-ADV-003.md) · Classify support tickets at scale · Classer des tickets de support à grande échelle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
