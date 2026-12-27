# GR-DAX-002 · Fix a DAX measure that returns an error

### Corriger une mesure DAX qui renvoie une erreur

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-002)

| Field | Value |
|---|---|
| **ID** | GR-DAX-002 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find the exact cause of a DAX error and fix it without changing the business meaning.

**FR.** Trouver la cause exacte d'une erreur DAX et la corriger sans changer le sens métier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DAX_MEASURE}}` | DAX measure | Mesure DAX | Margin % = DIVIDE ( [Margin], [Net Sales] ) · Margin % = DIVIDE ( [Margin], [Net Sales] ) |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find the exact cause of a DAX error and fix it without changing the business meaning.

# Data supplied
- DAX measure: {{DAX_MEASURE}}
- Error message: {{ERROR_MESSAGE}}
- Model schema: {{MODEL_SCHEMA}}

# Method
1. Translate {{ERROR_MESSAGE}} into plain language.
2. Locate the faulty fragment in {{DAX_MEASURE}} and explain the mechanism.
3. Give the minimal fix, then a more readable version if it adds value.
4. State the test proving that the meaning has not changed.

# Rules
- If two causes are possible, give the test that separates them instead of picking one.
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Cause in two lines, fragment before and after, full corrected measure, test.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Trouver la cause exacte d'une erreur DAX et la corriger sans changer le sens métier.

# Données fournies
- Mesure DAX : {{DAX_MEASURE}}
- Message d'erreur : {{ERROR_MESSAGE}}
- Schéma du modèle : {{MODEL_SCHEMA}}

# Méthode
1. Traduis {{ERROR_MESSAGE}} en langage simple.
2. Localise dans {{DAX_MEASURE}} le fragment fautif et explique le mécanisme.
3. Propose la correction minimale, puis une version plus lisible si elle apporte quelque chose.
4. Indique le test qui prouve que le sens n'a pas changé.

# Règles
- Si deux causes sont possibles, donne le test qui les départage au lieu de choisir.
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cause en deux lignes, fragment avant et après, mesure complète corrigée, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Cause in two lines, fragment before and after, full corrected measure, test.

**FR.** Cause en deux lignes, fragment avant et après, mesure complète corrigée, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "A single value for column 'region' cannot be determined": a column is read without aggregation. `SELECTEDVALUE(Customers[region])` handles the single-value case and returns blank when there are several.

**FR.** « A single value for column 'region' cannot be determined » : une colonne est lue sans agrégation. `SELECTEDVALUE(Customers[region])` règle le cas d'une seule valeur, avec un résultat vide si plusieurs.

## VALIDATION · VALIDATION

**EN.** The fix must work on a row, a subtotal and the grand total.

**FR.** La correction doit fonctionner sur une ligne, un sous-total et le total général.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Pasting the message without the measure.
- Hiding the error with IFERROR instead of understanding it.

**FR**

- Coller le message sans la mesure.
- Masquer l'erreur avec IFERROR au lieu de la comprendre.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** IFERROR is a plaster. When you take over a model, remove it first and see what shows up.
>
> **FR.** IFERROR est un pansement. Quand vous reprenez un modèle, retirez-le en premier et regardez ce qui apparaît.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX
- [GR-AUT-002](../../17-Automation/prompts/GR-AUT-002.md) · Debug a VBA macro · Déboguer une macro VBA
- [GR-XLS-071](../../04-Excel/prompts/GR-XLS-071.md) · Solve an Excel error (#N/A, #REF!, #VALUE!) · Résoudre une erreur Excel (#N/A, #REF!, #VALEUR!)

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
