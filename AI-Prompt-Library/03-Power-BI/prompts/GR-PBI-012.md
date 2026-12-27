# GR-PBI-012 · Model a ragged hierarchy

### Modéliser une hiérarchie irrégulière

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-012)

| Field | Value |
|---|---|
| **ID** | GR-PBI-012 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Display an organisation chart or chart of accounts with varying depth.

**FR.** Afficher un organigramme ou un plan de comptes à profondeur variable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{HIERARCHY_ROWS}}` | Hierarchy rows | Lignes de la hiérarchie | id;parent;name · id;parent;nom |
| `{{MAX_DEPTH}}` | Maximum depth | Profondeur maximale | 10 · 10 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Display an organisation chart or chart of accounts with varying depth.

# Data supplied
- Hierarchy rows: {{HIERARCHY_ROWS}}
- Maximum depth: {{MAX_DEPTH}}

# Method
1. Check roots, loops and missing parents in {{HIERARCHY_ROWS}}.
2. Create path and levels up to {{MAX_DEPTH}} with the PATH functions.
3. Write the measure that hides repeated levels.
4. Explain how to handle amounts carried by a parent.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Calculated columns, display measure, anomaly report.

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
Afficher un organigramme ou un plan de comptes à profondeur variable.

# Données fournies
- Lignes de la hiérarchie : {{HIERARCHY_ROWS}}
- Profondeur maximale : {{MAX_DEPTH}}

# Méthode
1. Vérifie dans {{HIERARCHY_ROWS}} les racines, boucles et parents absents.
2. Crée chemin et niveaux jusqu'à {{MAX_DEPTH}} avec les fonctions PATH.
3. Écris la mesure qui masque les niveaux répétés.
4. Explique comment gérer les montants portés par un parent.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Colonnes calculées, mesure d'affichage, rapport d'anomalies.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Calculated columns, display measure, anomaly report.

**FR.** Colonnes calculées, mesure d'affichage, rapport d'anomalies.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Level2 = PATHITEM(PATH(Accounts[id], Accounts[parent_id]), 2, INTEGER)` returns blank for a root.

**FR.** `Level2 = PATHITEM(PATH(Accounts[id], Accounts[parent_id]), 2, INTEGER)` renvoie vide pour une racine.

## VALIDATION · VALIDATION

**EN.** The sum of level 1 equals the fact table total.

**FR.** La somme du niveau 1 égale le total de la table de faits.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Repeating the parent name on empty levels without hiding it.
- Ignoring an A, B, A loop.

**FR**

- Répéter le nom du parent sur les niveaux vides sans le masquer.
- Ignorer une boucle A, B, A.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look for missing parents first: they are the usual cause of vanishing amounts.
>
> **FR.** Cherchez les parents absents en premier : c'est la cause habituelle des montants qui disparaissent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-011](../../07-SQL/prompts/GR-SQL-011.md) · Walk a hierarchy with a recursive query · Parcourir une hiérarchie avec une requête récursive
- [GR-XPB-031](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-031.md) · Create an Excel vs Power BI control page · Créer une page de contrôle Excel contre Power BI
- [GR-VIZ-003](../../20-Data-Visualization/prompts/GR-VIZ-003.md) · Choose the right chart for a question · Choisir le bon graphique pour une question

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
