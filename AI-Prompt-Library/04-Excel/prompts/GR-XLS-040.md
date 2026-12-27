# GR-XLS-040 · Find a break-even point

### Trouver un seuil de rentabilité

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-040)

| Field | Value |
|---|---|
| **ID** | GR-XLS-040 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Determine the volume or price that breaks even, and the safety margin.

**FR.** Déterminer le volume ou le prix qui équilibre un projet, et sa marge de sécurité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{PRICE_ASSUMPTIONS}}` | Price assumptions | Hypothèses de prix | Price 40, 5% variation · Prix 40, variation de 5 % |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Determine the volume or price that breaks even, and the safety margin.

# Data supplied
- Cost structure: {{COST_STRUCTURE}}
- Price assumptions: {{PRICE_ASSUMPTIONS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Split {{COST_STRUCTURE}} into fixed, variable and mixed costs.
2. Write the break-even formula in volume and value.
3. Check with Goal Seek.
4. Test {{PRICE_ASSUMPTIONS}} and compute the safety margin.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Cost classification, formulas, sensitivity table.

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
Déterminer le volume ou le prix qui équilibre un projet, et sa marge de sécurité.

# Données fournies
- Structure des coûts : {{COST_STRUCTURE}}
- Hypothèses de prix : {{PRICE_ASSUMPTIONS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Sépare dans {{COST_STRUCTURE}} charges fixes, variables et mixtes.
2. Écris la formule du seuil en volume et en valeur.
3. Vérifie avec la Valeur cible.
4. Teste {{PRICE_ASSUMPTIONS}} et calcule la marge de sécurité.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Classement des coûts, formules, tableau de sensibilité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Cost classification, formulas, sensitivity table.

**FR.** Classement des coûts, formules, tableau de sensibilité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Fixed 60,000, price 50, variable 30: `=60000/(50-30)` = 3,000 units. At 48: 3,334.

**FR.** Fixes 60 000, prix 50, variable 30 : `=60000/(50-30)` = 3 000 unités. À 48 : 3 334.

## VALIDATION · VALIDATION

**EN.** At break-even the computed profit is zero.

**FR.** Au seuil, le résultat calculé vaut zéro.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Treating a salary as variable without checking.
- Forgetting steps in fixed costs.

**FR**

- Traiter un salaire comme variable sans vérifier.
- Oublier les paliers de charges fixes.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| ROUNDUP | ARRONDI.SUP | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Express break-even as a date: "we make money from 19 October".
>
> **FR.** Donnez le seuil en jours : « nous gagnons de l'argent à partir du 19 octobre ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-002](../../14-Supply-Chain/prompts/GR-SCM-002.md) · Compute safety stock and reorder point · Calculer un stock de sécurité et un point de commande
- [GR-CTL-012](../../10-Management-Control/prompts/GR-CTL-012.md) · Choose between make and buy · Choisir entre faire et faire faire
- [GR-CTL-003](../../10-Management-Control/prompts/GR-CTL-003.md) · Split a variance into price, volume and mix · Décomposer un écart en prix, volume et mix

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
