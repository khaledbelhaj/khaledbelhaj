# GR-DAX-003 · Explain filter context step by step

### Expliquer le contexte de filtre pas à pas

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-003)

| Field | Value |
|---|---|
| **ID** | GR-DAX-003 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Understand why a measure gives a certain value in a certain cell.

**FR.** Comprendre pourquoi une mesure donne telle valeur dans telle cellule.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DAX_MEASURE}}` | DAX measure | Mesure DAX | Margin % = DIVIDE ( [Margin], [Net Sales] ) · Margin % = DIVIDE ( [Margin], [Net Sales] ) |
| `{{VISUAL_DESCRIPTION}}` | Visual description | Description du visuel | Pie chart of 9 regions · Camembert de 9 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand why a measure gives a certain value in a certain cell.

# Data supplied
- DAX measure: {{DAX_MEASURE}}
- Visual description: {{VISUAL_DESCRIPTION}}
- Model schema: {{MODEL_SCHEMA}}

# Method
1. List the filters active in the cell described by {{VISUAL_DESCRIPTION}}: axes, slicers, page filters.
2. Walk through {{DAX_MEASURE}} function by function, showing which filter is added, replaced or removed.
3. Repeat for the total.
4. End with one check question for the reader.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of step, active filters, visible rows, result; one version for the cell, one for the total.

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
Comprendre pourquoi une mesure donne telle valeur dans telle cellule.

# Données fournies
- Mesure DAX : {{DAX_MEASURE}}
- Description du visuel : {{VISUAL_DESCRIPTION}}
- Schéma du modèle : {{MODEL_SCHEMA}}

# Méthode
1. Liste les filtres actifs dans la cellule décrite par {{VISUAL_DESCRIPTION}} : axes, segments, filtres de page.
2. Déroule {{DAX_MEASURE}} fonction par fonction en montrant quel filtre est ajouté, remplacé ou retiré.
3. Refais l'exercice pour le total.
4. Termine par une question de contrôle pour le lecteur.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau étape, filtres actifs, lignes visibles, résultat ; une version pour la cellule, une pour le total.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of step, active filters, visible rows, result; one version for the cell, one for the total.

**FR.** Tableau étape, filtres actifs, lignes visibles, résultat ; une version pour la cellule, une pour le total.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `CALCULATE([Sales], Customers[region] = "North")` on the South row: the South filter is replaced by North, so every row shows the North value.

**FR.** `CALCULATE([Sales], Customers[region] = "North")` sur la ligne South : le filtre South est remplacé par North, donc chaque ligne affiche la valeur de North.

## VALIDATION · VALIDATION

**EN.** Check the number of visible rows with a `COUNTROWS(Sales)` measure in the same visual.

**FR.** Vérifiez le nombre de lignes visibles avec une mesure `COUNTROWS(Sales)` dans le même visuel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Mixing up row context and filter context.
- Forgetting page and report filters.

**FR**

- Confondre contexte de ligne et contexte de filtre.
- Oublier les filtres de page et de rapport.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Always ask "what is filtering this cell?". Many DAX errors are solved by that single question.
>
> **FR.** Demandez toujours « qu'est-ce qui filtre cette cellule ? ». Beaucoup d'erreurs DAX se règlent avec cette seule question.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX
- [GR-DAX-001](GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests
- [GR-PQ-001](../../05-Power-Query/prompts/GR-PQ-001.md) · Clean an imported table step by step · Nettoyer une table importée étape par étape

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
