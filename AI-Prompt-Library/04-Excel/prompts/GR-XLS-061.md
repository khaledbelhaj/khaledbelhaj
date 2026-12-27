# GR-XLS-061 · Analyse a series with quartiles and outliers

### Analyser une série par quartiles et valeurs extrêmes

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-061)

| Field | Value |
|---|---|
| **ID** | GR-XLS-061 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Spot extreme values with a simple, debatable rule.

**FR.** Repérer des valeurs extrêmes avec une règle simple et discutable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATA_COLUMN}}` | Column studied | Colonne étudiée | unit_price · unit_price |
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
Spot extreme values with a simple, debatable rule.

# Data supplied
- Column studied: {{DATA_COLUMN}}
- Business rules: {{BUSINESS_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Compute median, quartiles and interquartile range of {{DATA_COLUMN}}.
2. Flag values beyond 1.5 times the range.
3. Compare with {{BUSINESS_RULES}}: error, rare case or normal case.
4. Show the average with and without.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Statistics, review list, effect on the average.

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
Repérer des valeurs extrêmes avec une règle simple et discutable.

# Données fournies
- Colonne étudiée : {{DATA_COLUMN}}
- Règles métier : {{BUSINESS_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Calcule médiane, quartiles et écart interquartile de {{DATA_COLUMN}}.
2. Marque les valeurs hors de 1,5 fois l'écart.
3. Confronte-les à {{BUSINESS_RULES}} : erreur, cas rare ou cas normal.
4. Montre moyenne avec et sans.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Statistiques, liste à examiner, effet sur la moyenne.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Statistics, review list, effect on the average.

**FR.** Statistiques, liste à examiner, effet sur la moyenne.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=QUARTILE.INC(B2:B500,3)+1.5*(QUARTILE.INC(B2:B500,3)-QUARTILE.INC(B2:B500,1))`

**FR.** `=QUARTILE.INCLURE(B2:B500;3)+1,5*(QUARTILE.INCLURE(B2:B500;3)-QUARTILE.INCLURE(B2:B500;1))`

## VALIDATION · VALIDATION

**EN.** Review the five highest values by hand.

**FR.** Examinez à la main les cinq plus fortes valeurs.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Removing a value because it is inconvenient.
- Applying the rule to ten observations.

**FR**

- Supprimer une valeur parce qu'elle gêne.
- Appliquer la règle à dix observations.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| QUARTILE.INC | QUARTILE.INCLURE | Excel 2016 or earlier | Available · Disponible |
| MEDIAN | MEDIANE | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The outlier is sometimes your best customer. Call before you delete.
>
> **FR.** La valeur extrême est parfois votre meilleur client. Appelez avant d'effacer.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-003](../../08-Data-Analysis/prompts/GR-DAT-003.md) · Spot outliers and interpret them · Repérer des valeurs aberrantes et les interpréter
- [GR-DAT-008](../../08-Data-Analysis/prompts/GR-DAT-008.md) · Forecast a monthly series and measure the error · Prévoir une série mensuelle et mesurer l'erreur
- [GR-PRO-006](../../13-Procurement/prompts/GR-PRO-006.md) · Analyse actual delivery lead times · Analyser les délais de livraison réels

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
