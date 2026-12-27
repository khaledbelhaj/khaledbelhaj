# GR-XLS-017 · Clean a file before analysis

### Nettoyer un fichier avant analyse

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-017)

| Field | Value |
|---|---|
| **ID** | GR-XLS-017 |
| **CATEGORY** | Excel · Data cleaning and control |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Fix spaces, case, numbers stored as text and mixed dates while keeping a trail.

**FR.** Corriger espaces, casse, nombres en texte et dates mixtes en gardant une trace.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{TARGET_SCHEMA}}` | Target schema | Schéma cible | Date, Customer, Amount · Date, Client, Montant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Fix spaces, case, numbers stored as text and mixed dates while keeping a trail.

# Data supplied
- Sample rows: {{SAMPLE_ROWS}}
- Target schema: {{TARGET_SCHEMA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. List the defects in {{SAMPLE_ROWS}} by column.
2. Suggest the fix by formula and by Excel tool.
3. Write formulas towards {{TARGET_SCHEMA}} in new columns.
4. Count changed values and those still doubtful.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of column, defect, fix, count; formulas; doubtful list.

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
Corriger espaces, casse, nombres en texte et dates mixtes en gardant une trace.

# Données fournies
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Schéma cible : {{TARGET_SCHEMA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Dresse la liste des défauts de {{SAMPLE_ROWS}} par colonne.
2. Propose la correction par formule et par outil d'Excel.
3. Écris les formules vers {{TARGET_SCHEMA}} dans de nouvelles colonnes.
4. Compte les valeurs changées et celles qui restent douteuses.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau colonne, défaut, correction, nombre ; formules ; liste douteuse.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of column, defect, fix, count; formulas; doubtful list.

**FR.** Tableau colonne, défaut, correction, nombre ; formules ; liste douteuse.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=PROPER(TRIM(SUBSTITUTE(C2,CHAR(160)," ")))` also removes non-breaking spaces.

**FR.** `=NOMPROPRE(SUPPRESPACE(SUBSTITUE(C2;CAR(160);" ")))` enlève aussi les espaces insécables.

## VALIDATION · VALIDATION

**EN.** Rows before = rows after, and the amount total is explained.

**FR.** Lignes avant = lignes après, et le total des montants est expliqué.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Correcting in the original column.
- Letting the AI guess an ambiguous date such as 03/04.

**FR**

- Corriger dans la colonne d'origine.
- Laisser l'IA deviner une date ambiguë comme 03/04.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| TRIM | SUPPRESPACE | Excel 2016 or earlier | Available · Disponible |
| SUBSTITUTE | SUBSTITUE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** 03/04: March or April? Ask the source, do not toss a coin.
>
> **FR.** 03/04 : mars ou avril ? Demandez la source, ne tirez pas à pile ou face.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-001](../../05-Power-Query/prompts/GR-PQ-001.md) · Clean an imported table step by step · Nettoyer une table importée étape par étape
- [GR-XLS-021](GR-XLS-021.md) · Convert numbers and dates stored as text · Convertir des nombres et dates stockés en texte
- [GR-COP-006](../../15-Microsoft-Copilot/prompts/GR-COP-006.md) · Analyse a table with Copilot in Excel · Analyser un tableau avec Copilot dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
