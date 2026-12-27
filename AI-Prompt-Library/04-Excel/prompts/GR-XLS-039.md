# GR-XLS-039 · Simulate profit scenarios

### Simuler des scénarios de résultat

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-039)

| Field | Value |
|---|---|
| **ID** | GR-XLS-039 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Measure the effect of combined assumptions on profit without duplicating the file.

**FR.** Mesurer l'effet d'hypothèses combinées sur le résultat, sans dupliquer le fichier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_CASE}}` | Base case | Scénario de base | Sales 100,000, costs 82,000 · Ventes 100 000, coûts 82 000 |
| `{{SCENARIO_ASSUMPTIONS}}` | Scenario assumptions | Hypothèses de scénarios | Cautious −5%, central 0, high +4% · Prudent −5 %, central 0, haut +4 % |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure the effect of combined assumptions on profit without duplicating the file.

# Data supplied
- Base case: {{BASE_CASE}}
- Scenario assumptions: {{SCENARIO_ASSUMPTIONS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Isolate the {{BASE_CASE}} assumptions on one sheet.
2. Create a selector fed by {{SCENARIO_ASSUMPTIONS}}.
3. Build the scenario comparison table.
4. Find the assumption that weighs most.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Workbook plan, selector formulas, comparison table, sensitivity.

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
Mesurer l'effet d'hypothèses combinées sur le résultat, sans dupliquer le fichier.

# Données fournies
- Scénario de base : {{BASE_CASE}}
- Hypothèses de scénarios : {{SCENARIO_ASSUMPTIONS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Isole les hypothèses de {{BASE_CASE}} dans une feuille unique.
2. Crée un sélecteur alimenté par {{SCENARIO_ASSUMPTIONS}}.
3. Construis le tableau comparatif des scénarios.
4. Trouve l'hypothèse qui pèse le plus.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan du classeur, formules du sélecteur, tableau comparatif, sensibilité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Workbook plan, selector formulas, comparison table, sensitivity.

**FR.** Plan du classeur, formules du sélecteur, tableau comparatif, sensibilité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=CHOOSE(Scenario,B2,C2,D2)`: low, central, high. A 2% price cut costs more than a 5% volume drop.

**FR.** `=CHOISIR(Scenario;B2;C2;D2)` : bas, central, haut. Une baisse de prix de 2 % coûte plus qu'une baisse de volume de 5 %.

## VALIDATION · VALIDATION

**EN.** The central scenario gives back exactly the budget.

**FR.** Le scénario central redonne exactement le budget.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Three files "v_low", "v_high", "v_final".
- Scenarios where a single assumption changes.

**FR**

- Trois fichiers « v_bas », « v_haut », « v_final ».
- Des scénarios dont une seule hypothèse change.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| CHOOSE | CHOISIR | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Name a scenario by its story, "loss of the top customer", not "pessimistic".
>
> **FR.** Nommez un scénario par son histoire, « perte du premier client », pas par « pessimiste ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-014](../../10-Management-Control/prompts/GR-CTL-014.md) · Compare three business scenarios · Comparer trois scénarios économiques
- [GR-GEN-013](../../01-General-AI/prompts/GR-GEN-013.md) · Build an honest business plan · Construire un business plan honnête
- [GR-COP-006](../../15-Microsoft-Copilot/prompts/GR-COP-006.md) · Analyse a table with Copilot in Excel · Analyser un tableau avec Copilot dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
