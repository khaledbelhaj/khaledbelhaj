# GR-XLS-057 · Compute seasonal indices

### Calculer des indices saisonniers

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-057)

| Field | Value |
|---|---|
| **ID** | GR-XLS-057 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Know whether a month is really good once the seasonal effect is removed.

**FR.** Savoir si un mois est vraiment bon, une fois l'effet de saison retiré.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MONTHLY_SERIES}}` | Monthly series | Série mensuelle | 2024-01; 210,400 · 2024-01 ; 210 400 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know whether a month is really good once the seasonal effect is removed.

# Data supplied
- Monthly series: {{MONTHLY_SERIES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check that there are at least two full years.
2. Divide each month's average by the overall average.
3. Bring the average of the twelve indices back to 1.
4. Divide each value by its index and read the trend again.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Twelve indices, adjusted series, three-sentence reading, limits.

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
Savoir si un mois est vraiment bon, une fois l'effet de saison retiré.

# Données fournies
- Série mensuelle : {{MONTHLY_SERIES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie qu'il y a au moins deux années complètes.
2. Divise la moyenne de chaque mois par la moyenne générale.
3. Ramène la moyenne des douze indices à 1.
4. Divise chaque valeur par son indice et relis la tendance.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Douze indices, série corrigée, lecture en trois phrases, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Twelve indices, adjusted series, three-sentence reading, limits.

**FR.** Douze indices, série corrigée, lecture en trois phrases, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** August: average 62 against an overall average of 100, index 0.62. An August at 68 is worth 109.7 once adjusted: a good month.

**FR.** Août : moyenne 62 pour une moyenne générale de 100, indice 0,62. Un août à 68 vaut 109,7 après correction : c'est un bon mois.

## VALIDATION · VALIDATION

**EN.** The average of the twelve indices is 1.

**FR.** La moyenne des douze indices vaut 1.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Computing from a single year.
- Keeping a crisis month in the average.

**FR**

- Calculer sur une seule année.
- Garder un mois de crise dans la moyenne.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| AVERAGEIFS | MOYENNE.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write the index under the month name in your reports. False debates about August will stop.
>
> **FR.** Écrivez l'indice sous le nom du mois dans vos rapports. Les faux débats sur le mois d'août s'arrêtent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-046](GR-XLS-046.md) · Spread an annual budget by month · Répartir un budget annuel par mois
- [GR-XLS-061](GR-XLS-061.md) · Analyse a series with quartiles and outliers · Analyser une série par quartiles et valeurs extrêmes
- [GR-PQ-010](../../05-Power-Query/prompts/GR-PQ-010.md) · Generate a full dynamic calendar · Générer un calendrier dynamique complet

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
