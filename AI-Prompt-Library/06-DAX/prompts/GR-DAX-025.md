# GR-DAX-025 · Replace a heavy calculation with window functions

### Remplacer un calcul lourd par les fonctions de fenêtre

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-025)

| Field | Value |
|---|---|
| **ID** | GR-DAX-025 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Simplify running totals, ranks and row comparisons with WINDOW, OFFSET and INDEX.

**FR.** Simplifier cumuls, rangs et comparaisons de ligne à ligne avec WINDOW, OFFSET et INDEX.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DAX_MEASURE}}` | DAX measure | Mesure DAX | Margin % = DIVIDE ( [Margin], [Net Sales] ) · Margin % = DIVIDE ( [Margin], [Net Sales] ) |
| `{{VISUAL_DESCRIPTION}}` | Visual description | Description du visuel | Pie chart of 9 regions · Camembert de 9 régions |
| `{{SORT_ORDER}}` | Sort order | Ordre de tri | Amount, descending · Montant décroissant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Simplify running totals, ranks and row comparisons with WINDOW, OFFSET and INDEX.

# Data supplied
- DAX measure: {{DAX_MEASURE}}
- Visual description: {{VISUAL_DESCRIPTION}}
- Sort order: {{SORT_ORDER}}

# Method
1. Restate what {{DAX_MEASURE}} does in {{VISUAL_DESCRIPTION}}.
2. Write the equivalent with the right window function, giving ORDERBY and PARTITIONBY from {{SORT_ORDER}}.
3. Show the expected result on five rows.
4. Say when to keep the old version.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Old and new code, five-row table, recommendation.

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
Simplifier cumuls, rangs et comparaisons de ligne à ligne avec WINDOW, OFFSET et INDEX.

# Données fournies
- Mesure DAX : {{DAX_MEASURE}}
- Description du visuel : {{VISUAL_DESCRIPTION}}
- Ordre de tri : {{SORT_ORDER}}

# Méthode
1. Reformule ce que fait {{DAX_MEASURE}} dans {{VISUAL_DESCRIPTION}}.
2. Écris l'équivalent avec la fonction de fenêtre adaptée, en précisant ORDERBY et PARTITIONBY selon {{SORT_ORDER}}.
3. Donne le résultat attendu sur cinq lignes.
4. Dis dans quel cas garder l'ancienne version.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Ancien et nouveau code, tableau de cinq lignes, recommandation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Old and new code, five-row table, recommendation.

**FR.** Ancien et nouveau code, tableau de cinq lignes, recommandation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Previous displayed month: `CALCULATE([Sales], OFFSET(-1, ALLSELECTED('Date'[YearMonth]), ORDERBY('Date'[YearMonth])))`.

**FR.** Mois précédent affiché : `CALCULATE([Sales], OFFSET(-1, ALLSELECTED('Date'[YearMonth]), ORDERBY('Date'[YearMonth])))`.

## VALIDATION · VALIDATION

**EN.** Compare both versions on the first and last row of each partition.

**FR.** Comparez les deux versions sur la première et la dernière ligne de chaque partition.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Mixing up "previous displayed row" and "previous calendar month".
- Forgetting the sort order.

**FR**

- Confondre « ligne précédente affichée » et « mois calendaire précédent ».
- Oublier l'ordre de tri.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** OFFSET follows the visual, not the calendar. If a month is missing, it jumps over it.
>
> **FR.** OFFSET suit le visuel, pas le calendrier. Si un mois manque, il saute par-dessus.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-003](../../07-SQL/prompts/GR-SQL-003.md) · Compute running totals and ranks with window functions · Calculer cumuls et rangs avec les fonctions de fenêtre
- [GR-XLS-015](../../04-Excel/prompts/GR-XLS-015.md) · Build running totals and ranks without macros · Construire un cumul et un rang sans macro
- [GR-VIZ-017](../../20-Data-Visualization/prompts/GR-VIZ-017.md) · Simplify an overloaded page · Réduire une page surchargée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
