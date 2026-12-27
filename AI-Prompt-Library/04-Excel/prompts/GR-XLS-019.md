# GR-XLS-019 · Detect cross-column inconsistencies

### Détecter les incohérences entre colonnes

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-019)

| Field | Value |
|---|---|
| **ID** | GR-XLS-019 |
| **CATEGORY** | Excel · Data cleaning and control |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Find rows where each value is plausible but their combination is not.

**FR.** Trouver les lignes où chaque valeur est plausible, mais pas leur combinaison.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find rows where each value is plausible but their combination is not.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Business rules: {{BUSINESS_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Turn {{BUSINESS_RULES}} into cross-column checks.
2. Suggest five more checks from {{TABLE_STRUCTURE}}.
3. Write one formula per check and a summary column.
4. Rank by severity.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of check, formula, severity, number of cases.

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
Trouver les lignes où chaque valeur est plausible, mais pas leur combinaison.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles métier : {{BUSINESS_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Transforme {{BUSINESS_RULES}} en contrôles entre colonnes.
2. Propose cinq contrôles supplémentaires tirés de {{TABLE_STRUCTURE}}.
3. Écris une formule par contrôle et une colonne de synthèse.
4. Classe par gravité.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau contrôle, formule, gravité, nombre de cas.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of check, formula, severity, number of cases.

**FR.** Tableau contrôle, formule, gravité, nombre de cas.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Absence after leaving: `=AND(F2<>"",C2>F2)`. Two cases in HR_Analytics: EMP010 and EMP011.

**FR.** Absence postérieure au départ : `=ET(F2<>"";C2>F2)`. Deux cas dans HR_Analytics : EMP010 et EMP011.

## VALIDATION · VALIDATION

**EN.** Cases found are confirmed in the source system.

**FR.** Les cas trouvés sont confirmés dans le système source.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Checking each column in isolation.
- Correcting in Excel instead of the source.

**FR**

- Contrôler chaque colonne isolément.
- Corriger dans Excel au lieu de la source.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| AND | ET | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask the business "what can never happen?". Each answer is a check.
>
> **FR.** Demandez au métier « qu'est-ce qui ne peut jamais arriver ? ». Chaque réponse est un contrôle.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-008](../../05-Power-Query/prompts/GR-PQ-008.md) · Detect anomalies while loading · Détecter des anomalies dès le chargement
- [GR-XLS-002](GR-XLS-002.md) · Cross row and column with INDEX and MATCH · Croiser ligne et colonne avec INDEX et EQUIV
- [GR-PQ-011](../../05-Power-Query/prompts/GR-PQ-011.md) · Unpivot a cross-tab with two header rows · Dépivoter un tableau croisé à double en-tête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
