# GR-DAX-004 · Speed up a slow DAX measure

### Optimiser une mesure DAX lente

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-004)

| Field | Value |
|---|---|
| **ID** | GR-DAX-004 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Reduce a measure's run time while keeping exactly the same result.

**FR.** Réduire le temps d'exécution d'une mesure en gardant strictement le même résultat.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DAX_MEASURE}}` | DAX measure | Mesure DAX | Margin % = DIVIDE ( [Margin], [Net Sales] ) · Margin % = DIVIDE ( [Margin], [Net Sales] ) |
| `{{SERVER_TIMINGS}}` | Server timings | Temps serveur | SE 1,620 ms, FE 90 ms, 14 queries · SE 1 620 ms, FE 90 ms, 14 requêtes |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Reduce a measure's run time while keeping exactly the same result.

# Data supplied
- DAX measure: {{DAX_MEASURE}}
- Server timings: {{SERVER_TIMINGS}}
- Model schema: {{MODEL_SCHEMA}}

# Method
1. Read {{SERVER_TIMINGS}} and say whether time goes to the formula or the storage engine.
2. Spot nested iterations, FILTER on a whole table and repeated context transitions in {{DAX_MEASURE}}.
3. Offer up to three rewrites, from safest to riskiest.
4. Write the DAX query comparing old and new versions row by row.

# Rules
- Do not announce any numeric gain: it has to be measured.
- Without timings, give ranked hypotheses only.
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagnosis, rewrites with reason and risk, comparison query.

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
Réduire le temps d'exécution d'une mesure en gardant strictement le même résultat.

# Données fournies
- Mesure DAX : {{DAX_MEASURE}}
- Temps serveur : {{SERVER_TIMINGS}}
- Schéma du modèle : {{MODEL_SCHEMA}}

# Méthode
1. Lis {{SERVER_TIMINGS}} et dis si le temps part dans le moteur de formule ou de stockage.
2. Repère dans {{DAX_MEASURE}} les itérations imbriquées, FILTER sur table entière et transitions de contexte répétées.
3. Propose jusqu'à trois réécritures, de la plus sûre à la plus risquée.
4. Écris la requête DAX qui compare ancienne et nouvelle version ligne à ligne.

# Règles
- N'annonce aucun gain chiffré : il se mesure.
- Sans mesures de temps, donne seulement des hypothèses classées.
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Diagnostic, réécritures avec raison et risque, requête de comparaison.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagnosis, rewrites with reason and risk, comparison query.

**FR.** Diagnostic, réécritures avec raison et risque, requête de comparaison.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Replace `CALCULATE([Sales], FILTER(Sales, Sales[quantity] > 10))` with `CALCULATE([Sales], KEEPFILTERS(Sales[quantity] > 10))`: a column is filtered, not the whole table.

**FR.** Remplacer `CALCULATE([Sales], FILTER(Sales, Sales[quantity] > 10))` par `CALCULATE([Sales], KEEPFILTERS(Sales[quantity] > 10))` : on filtre une colonne et non toute la table.

## VALIDATION · VALIDATION

**EN.** Run each version five times with a cleared cache and compare medians. No difference in value is accepted.

**FR.** Exécutez chaque version cinq fois, cache vidé, et comparez la médiane. Zéro écart de valeur accepté.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Optimising before measuring.
- Judging from a single run.

**FR**

- Optimiser avant de mesurer.
- Juger sur une seule exécution.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the visual: ten measures in a 5,000-row matrix cannot be saved by any DAX rewrite.
>
> **FR.** Commencez par le visuel : dix mesures dans une matrice de 5 000 lignes, aucune réécriture DAX ne sauvera ça.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-007](../../18-Power-Automate/prompts/GR-PAU-007.md) · Speed up a slow flow · Accélérer un flux trop lent
- [GR-XLS-072](../../04-Excel/prompts/GR-XLS-072.md) · Speed up a slow workbook · Accélérer un classeur lent
- [GR-PBI-019](../../03-Power-BI/prompts/GR-PBI-019.md) · Interpret a Performance Analyzer export · Interpréter un export de l'Analyseur de performances

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
