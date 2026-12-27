# GR-DAT-004 · Break down a change by contribution

### Décomposer une évolution par contribution

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-004)

| Field | Value |
|---|---|
| **ID** | GR-DAT-004 |
| **CATEGORY** | Data Analysis · Explore and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Explain where an overall rise or fall comes from.

**FR.** Expliquer d'où vient une hausse ou une baisse globale.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATA_DESCRIPTION}}` | Data description | Description des données | 3,000 orders, 8 columns, 2024-2025 · 3 000 commandes, 8 colonnes, 2024-2025 |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{ANALYSIS_DIMENSION}}` | Analysis dimension | Axe d'analyse | Region · Région |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Explain where an overall rise or fall comes from.

# Data supplied
- Data description: {{DATA_DESCRIPTION}}
- Current period: {{PERIOD_CURRENT}}
- Reference period: {{PERIOD_REFERENCE}}
- Analysis dimension: {{ANALYSIS_DIMENSION}}

# Method
1. Compute each item's contribution in growth points.
2. Check that the sum equals total change.
3. Separate volume, price and mix effects if possible.
4. Write three sentences, from most to least important.

# Rules
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Contribution table, check, three sentences.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste de données prudent, qui sépare fait et hypothèse.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Expliquer d'où vient une hausse ou une baisse globale.

# Données fournies
- Description des données : {{DATA_DESCRIPTION}}
- Période étudiée : {{PERIOD_CURRENT}}
- Période de référence : {{PERIOD_REFERENCE}}
- Axe d'analyse : {{ANALYSIS_DIMENSION}}

# Méthode
1. Calcule la contribution de chaque élément en points de croissance.
2. Vérifie que la somme égale l'évolution totale.
3. Distingue effet de volume, de prix et de mélange si possible.
4. Formule trois phrases, de la plus à la moins importante.

# Règles
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des contributions, contrôle, trois phrases.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Contribution table, check, three sentences.

**FR.** Tableau des contributions, contrôle, trois phrases.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** +12.2%: South +6.5 points, Export +4.4, Centre +2.4, North −1.2. Sum: 12.2 after rounding.

**FR.** +12,2 % : Sud +6,5 points, Export +4,4, Centre +2,4, Nord −1,2. Somme : 12,2 après arrondi.

## VALIDATION · VALIDATION

**EN.** The sum of contributions equals the change.

**FR.** La somme des contributions égale l'évolution.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Quoting the highest percentage of a tiny item.
- Averaging the changes.

**FR**

- Citer le plus fort pourcentage d'un très petit élément.
- Faire la moyenne des évolutions.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Speak in contribution points. Isolated percentages mislead.
>
> **FR.** Parlez en points de contribution. Les pourcentages isolés trompent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-050](../../04-Excel/prompts/GR-XLS-050.md) · Analyse sales by region and product · Analyser des ventes par région et produit
- [GR-CTL-003](../../10-Management-Control/prompts/GR-CTL-003.md) · Split a variance into price, volume and mix · Décomposer un écart en prix, volume et mix
- [GR-DAX-009](../../06-DAX/prompts/GR-DAX-009.md) · Split margin change into rate and mix effects · Décomposer la marge entre effet taux et effet mix

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
