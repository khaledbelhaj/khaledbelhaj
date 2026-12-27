# GR-XLS-046 · Spread an annual budget by month

### Répartir un budget annuel par mois

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-046)

| Field | Value |
|---|---|
| **ID** | GR-XLS-046 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Turn an annual amount into twelve realistic months whose sum stays exact.

**FR.** Transformer un montant annuel en douze mois réalistes dont la somme reste exacte.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{SALES_DATA}}` | Sales data | Données de ventes | order;date;customer;product;quantity;amount · commande;date;client;produit;quantité;montant |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn an annual amount into twelve realistic months whose sum stays exact.

# Data supplied
- Budget data: {{BUDGET_DATA}}
- Sales data: {{SALES_DATA}}
- Known events: {{KNOWN_EVENTS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Compute the weight of each month over two years of {{SALES_DATA}}.
2. Correct months affected by an exceptional event.
3. Apply weights to the budget and round.
4. Put the rounding difference in a stated month, then add {{KNOWN_EVENTS}}.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Monthly weights, budget by month, sum check, assumptions.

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
Transformer un montant annuel en douze mois réalistes dont la somme reste exacte.

# Données fournies
- Données de budget : {{BUDGET_DATA}}
- Données de ventes : {{SALES_DATA}}
- Événements connus : {{KNOWN_EVENTS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Calcule le poids de chaque mois sur deux années de {{SALES_DATA}}.
2. Corrige les mois touchés par un fait exceptionnel.
3. Applique les poids au budget et arrondis.
4. Place la différence d'arrondi sur un mois annoncé, puis ajoute {{KNOWN_EVENTS}}.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Poids mensuels, budget par mois, contrôle de la somme, hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Monthly weights, budget by month, sum check, assumptions.

**FR.** Poids mensuels, budget par mois, contrôle de la somme, hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Budget 1,200,000, March weighs 9.4%: `=ROUND(1200000*9.4%,0)` = 112,800. Divided by twelve, March would have received 100,000.

**FR.** Budget 1 200 000, mars pèse 9,4 % : `=ARRONDI(1200000*9,4%;0)` = 112 800. Réparti par douze, mars aurait reçu 100 000.

## VALIDATION · VALIDATION

**EN.** The sum of the twelve months equals the budget exactly.

**FR.** La somme des douze mois est égale au budget, sans écart.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Dividing by twelve.
- Copying the seasonality of an abnormal year.

**FR**

- Diviser par douze.
- Copier la saisonnalité d'une année anormale.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| ROUND | ARRONDI | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A budget divided by twelve creates false variances every month. You will spend the year explaining them.
>
> **FR.** Un budget divisé par douze crée de faux écarts chaque mois. Vous passerez l'année à les expliquer.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-001](../../10-Management-Control/prompts/GR-CTL-001.md) · Build a budget from assumptions · Construire un budget à partir d'hypothèses
- [GR-DAX-008](../../06-DAX/prompts/GR-DAX-008.md) · Create a reliable rolling 12-month total · Créer un cumul glissant sur 12 mois fiable
- [GR-SQL-004](../../07-SQL/prompts/GR-SQL-004.md) · Compare two periods in a single query · Comparer deux périodes dans une même requête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
