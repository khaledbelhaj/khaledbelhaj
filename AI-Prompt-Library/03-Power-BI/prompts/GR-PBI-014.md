# GR-PBI-014 · Merge several PBIX files into one shared model

### Fusionner plusieurs fichiers PBIX en un modèle partagé

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-014)

| Field | Value |
|---|---|
| **ID** | GR-PBI-014 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Replace copied models with one semantic model and connected reports.

**FR.** Remplacer des modèles copiés par un modèle sémantique unique et des rapports connectés.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Replace copied models with one semantic model and connected reports.

# Data supplied
- Report inventory: {{REPORT_INVENTORY}}
- Measure list: {{MEASURE_LIST}}

# Method
1. Compare the models in {{REPORT_INVENTORY}}: sources, tables, measures.
2. Find measures in {{MEASURE_LIST}} with the same name and a different formula.
3. Define the target model and what stays local.
4. Write the report-by-report switch plan with rollback.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Conflict table, target model, switch plan.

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
Remplacer des modèles copiés par un modèle sémantique unique et des rapports connectés.

# Données fournies
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Liste des mesures : {{MEASURE_LIST}}

# Méthode
1. Compare les modèles de {{REPORT_INVENTORY}} : sources, tables, mesures.
2. Repère dans {{MEASURE_LIST}} les mesures de même nom à formule différente.
3. Définis le modèle cible et ce qui reste local.
4. Écris le plan de bascule rapport par rapport avec retour arrière.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des conflits, modèle cible, plan de bascule.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Conflict table, target model, switch plan.

**FR.** Tableau des conflits, modèle cible, plan de bascule.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Margin" exists in three versions, with and without freight. Finance must decide before any merge.

**FR.** « Marge » existe en trois versions, avec et sans transport. Décision à prendre par la finance avant toute fusion.

## VALIDATION · VALIDATION

**EN.** Each migrated report shows the same totals as the old one, or an explained gap.

**FR.** Chaque rapport migré affiche les mêmes totaux que l'ancien, ou un écart expliqué.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Switching everything on the same day.
- Merging models before agreeing on definitions.

**FR**

- Tout basculer le même jour.
- Fusionner les modèles avant d'accorder les définitions.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the most viewed report, not the simplest.
>
> **FR.** Commencez par le rapport le plus consulté, pas par le plus simple.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-010](GR-PBI-010.md) · Document a semantic model · Documenter automatiquement un modèle sémantique
- [GR-PBI-007](GR-PBI-007.md) · Create dimensions shared across reports · Créer des dimensions communes à plusieurs rapports
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
