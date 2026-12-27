# GR-XLS-023 · Profile an unknown table in five minutes

### Profiler un tableau inconnu en cinq minutes

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-023)

| Field | Value |
|---|---|
| **ID** | GR-XLS-023 |
| **CATEGORY** | Excel · Data cleaning and control |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Know what a file contains before using it.

**FR.** Savoir ce que contient un fichier avant de s'en servir.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know what a file contains before using it.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Sample rows: {{SAMPLE_ROWS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Infer the grain and likely key.
2. For each column give: type, blanks, unique values, minimum, maximum.
3. List five questions for the owner.
4. Say which analyses the file supports, or not.

# Rules
- If you only have an extract, say the statistics cover the extract.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page file identity sheet.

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
Savoir ce que contient un fichier avant de s'en servir.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Déduis le grain et la clé probable.
2. Donne pour chaque colonne : type, vides, valeurs uniques, minimum, maximum.
3. Relève cinq questions à poser au propriétaire.
4. Dis à quelles analyses le fichier se prête, ou non.

# Règles
- Si tu n'as qu'un extrait, dis que les statistiques portent sur l'extrait.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'identité du fichier en une page.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page file identity sheet.

**FR.** Fiche d'identité du fichier en une page.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Tickets: one row = one ticket, 900 rows, key ticket_id. Question: what does closed_at before opened_at mean?

**FR.** Tickets : une ligne = un ticket, 900 lignes, clé ticket_id. Question : que signifie closed_at antérieur à opened_at ?

## VALIDATION · VALIDATION

**EN.** Check two statistics with COUNTA and COUNTBLANK.

**FR.** Vérifiez deux statistiques avec NBVAL et NB.VIDE.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting calculations before knowing the key.
- Taking an extract for the whole.

**FR**

- Commencer les calculs avant de connaître la clé.
- Prendre un extrait pour l'ensemble.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| COUNTA | NBVAL | Excel 2016 or earlier | Available · Disponible |
| COUNTBLANK | NB.VIDE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Customer_Service.xlsx](../../datasets/Customer_Service.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write "one row = ..." at the top of the sheet. Everything else follows.
>
> **FR.** Écrivez « une ligne = ... » en haut de la feuille. Tout le reste en découle.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-001](../../08-Data-Analysis/prompts/GR-DAT-001.md) · Explore an unknown dataset · Explorer un jeu de données inconnu
- [GR-PQ-007](../../05-Power-Query/prompts/GR-PQ-007.md) · Decide what to do with null values · Décider du sort des valeurs nulles
- [GR-SCM-006](../../14-Supply-Chain/prompts/GR-SCM-006.md) · Forecast an item's consumption · Prévoir la consommation d'un article

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
