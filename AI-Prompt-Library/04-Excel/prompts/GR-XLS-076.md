# GR-XLS-076 · Test an Excel model before deciding

### Tester un modèle Excel avant de décider

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-076)

| Field | Value |
|---|---|
| **ID** | GR-XLS-076 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Stress a model with edge cases before relying on it.

**FR.** Éprouver un modèle avec des cas limites avant de s'appuyer dessus.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{WORKBOOK_DESCRIPTION}}` | Workbook description | Description du classeur | 14 sheets, annual budget, 3 authors · 14 feuilles, budget annuel, 3 auteurs |
| `{{KEY_OUTPUTS}}` | Key outputs | Résultats essentiels | Total margin, closing cash · Marge totale, trésorerie finale |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Stress a model with edge cases before relying on it.

# Data supplied
- Workbook description: {{WORKBOOK_DESCRIPTION}}
- Key outputs: {{KEY_OUTPUTS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Choose ten cases: zero, negative, very large, blank, past date, exact threshold.
2. Predict the expected result on {{KEY_OUTPUTS}} before each test.
3. Give the protocol so the file is not damaged.
4. Interpret abnormal reactions.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of case, expected, actual, verdict.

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
Éprouver un modèle avec des cas limites avant de s'appuyer dessus.

# Données fournies
- Description du classeur : {{WORKBOOK_DESCRIPTION}}
- Résultats essentiels : {{KEY_OUTPUTS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Choisis dix cas : zéro, négatif, très grand, vide, date passée, seuil exact.
2. Prédis le résultat attendu sur {{KEY_OUTPUTS}} avant chaque test.
3. Donne le protocole pour ne pas abîmer le fichier.
4. Interprète les réactions anormales.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau cas, attendu, obtenu, verdict.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of case, expected, actual, verdict.

**FR.** Tableau cas, attendu, obtenu, verdict.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Sales at zero: profit should equal minus fixed costs. If it stays positive, a constant is lurking.

**FR.** Ventes à zéro : le résultat devrait valoir moins les charges fixes. S'il reste positif, une constante traîne.

## VALIDATION · VALIDATION

**EN.** Double an input: the output reacts in the right direction and proportion.

**FR.** Doublez une donnée d'entrée : la sortie réagit dans le bon sens et la bonne proportion.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Testing the normal case only.
- Testing on the original.

**FR**

- Tester uniquement le cas normal.
- Tester sur l'original.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Set everything to zero. It is the fastest and cruellest test.
>
> **FR.** Mettez tout à zéro. C'est le test le plus rapide et le plus cruel.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-019](../../16-AI-Agents/prompts/GR-AGT-019.md) · Build a test set for an agent · Construire un jeu de tests pour un agent
- [GR-XPB-036](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-036.md) · Generate a shared Excel and Power BI test set · Générer un jeu de test commun Excel et Power BI
- [GR-DAT-006](../../08-Data-Analysis/prompts/GR-DAT-006.md) · Design an honest before-and-after test · Concevoir un test avant et après honnête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
