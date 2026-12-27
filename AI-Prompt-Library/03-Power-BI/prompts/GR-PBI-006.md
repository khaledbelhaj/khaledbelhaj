# GR-PBI-006 · Connect two fact tables without distorting totals

### Relier deux tables de faits sans fausser les totaux

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-006)

| Field | Value |
|---|---|
| **ID** | GR-PBI-006 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Compare facts at different grains, such as sales and budget.

**FR.** Comparer des faits de grains différents, comme ventes et budget.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FACT_A}}` | Fact table A | Table de faits A | Sales, by day and customer · Ventes, par jour et client |
| `{{FACT_B}}` | Fact table B | Table de faits B | Budget, by month and region · Budget, par mois et région |
| `{{SHARED_DIMENSIONS}}` | Shared dimensions | Dimensions partagées | Date, region · Date, région |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare facts at different grains, such as sales and budget.

# Data supplied
- Fact table A: {{FACT_A}}
- Fact table B: {{FACT_B}}
- Shared dimensions: {{SHARED_DIMENSIONS}}

# Method
1. State the grain of {{FACT_A}} and {{FACT_B}}.
2. Check that {{SHARED_DIMENSIONS}} are conformed and sufficient.
3. Explain why the facts should not be linked to each other.
4. Write the measures and hide the comparison below the shared grain.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Grain table, diagram, measures, display rule.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant Power BI senior, attentif au modèle avant les visuels.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comparer des faits de grains différents, comme ventes et budget.

# Données fournies
- Table de faits A : {{FACT_A}}
- Table de faits B : {{FACT_B}}
- Dimensions partagées : {{SHARED_DIMENSIONS}}

# Méthode
1. Énonce le grain de {{FACT_A}} et de {{FACT_B}}.
2. Vérifie que {{SHARED_DIMENSIONS}} sont conformes et suffisantes.
3. Explique pourquoi il ne faut pas relier les faits entre eux.
4. Écris les mesures et masque la comparaison sous le grain commun.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des grains, schéma, mesures, règle d'affichage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Grain table, diagram, measures, display rule.

**FR.** Tableau des grains, schéma, mesures, règle d'affichage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Budget by month and category, sales by day and product. Comparison is possible by month and category only.

**FR.** Budget au mois et par catégorie, ventes au jour et par produit. Comparaison possible au mois et à la catégorie seulement.

## VALIDATION · VALIDATION

**EN.** Each fact keeps the same total before and after linking.

**FR.** Total de chaque fait inchangé avant et après la mise en relation.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Spreading the budget by day without saying so.
- Creating a direct many-to-many relationship between facts.

**FR**

- Répartir le budget par jour sans le dire.
- Créer une relation plusieurs à plusieurs directe entre les faits.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Below the shared grain, show blank. A precise false figure does more damage than an empty cell.
>
> **FR.** Sous le grain commun, affichez du vide. Un faux chiffre précis fait plus de dégâts qu'une case blanche.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-001](GR-PBI-001.md) · Design a star schema from raw tables · Concevoir un modèle en étoile à partir de tables brutes
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot
- [GR-DAX-028](../../06-DAX/prompts/GR-DAX-028.md) · Convert currencies without distorting trends · Convertir des devises sans fausser les tendances

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
