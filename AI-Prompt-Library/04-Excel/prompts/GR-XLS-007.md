# GR-XLS-007 · Sum on several criteria

### Totaliser selon plusieurs critères

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-007)

| Field | Value |
|---|---|
| **ID** | GR-XLS-007 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Build a summary table with SUMIFS, date bounds included.

**FR.** Construire un tableau de synthèse avec SOMME.SI.ENS, bornes de dates comprises.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{FILTER_CRITERIA}}` | Filter criteria | Critères de filtre | South region, amount over 1,000 · Région Sud, montant supérieur à 1 000 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build a summary table with SUMIFS, date bounds included.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Filter criteria: {{FILTER_CRITERIA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Turn {{FILTER_CRITERIA}} into range, criterion pairs.
2. Write a copyable formula with date bounds.
3. Add a "not classified" row to reveal omissions.
4. Check against the grand total.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formula, summary table, total check.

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
Construire un tableau de synthèse avec SOMME.SI.ENS, bornes de dates comprises.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Critères de filtre : {{FILTER_CRITERIA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis {{FILTER_CRITERIA}} en paires plage, critère.
2. Écris la formule recopiable avec bornes de dates.
3. Ajoute la ligne « non classé » pour repérer les oublis.
4. Contrôle avec le total général.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule, tableau de synthèse, contrôle du total.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formula, summary table, total check.

**FR.** Formule, tableau de synthèse, contrôle du total.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=SUMIFS(Actual[amount],Actual[cost_center],$A2,Actual[month],">="&B$1,Actual[month],"<"&EDATE(B$1,1))`

**FR.** `=SOMME.SI.ENS(Actual[amount];Actual[cost_center];$A2;Actual[month];">="&B$1;Actual[month];"<"&MOIS.DECALER(B$1;1))`

## VALIDATION · VALIDATION

**EN.** Table total = source column total.

**FR.** Somme du tableau = somme de la colonne source.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "<=31/12" and losing the last day's hours.
- Forgetting misspelt labels such as "Mktg".

**FR**

- Écrire "<=31/12" et perdre les heures du dernier jour.
- Oublier les libellés mal écrits, comme « Mktg ».

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| EDATE | MOIS.DECALER | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The "not classified" row is the most profitable one in your table.
>
> **FR.** La ligne « non classé » est la plus rentable de votre tableau.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-002](GR-XLS-002.md) · Cross row and column with INDEX and MATCH · Croiser ligne et colonne avec INDEX et EQUIV
- [GR-XLS-003](GR-XLS-003.md) · Return every match, not just the first · Renvoyer toutes les correspondances, pas seulement la première
- [GR-ENG-007](../../02-Prompt-Engineering/prompts/GR-ENG-007.md) · Compare several AI answers to the same prompt · Comparer plusieurs réponses d'IA au même prompt

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
