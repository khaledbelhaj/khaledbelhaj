# GR-VIZ-012 · Rewrite descriptive titles as conclusions

### Réécrire des titres descriptifs en titres de conclusion

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-012)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-012 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Replace "Sales by region" with a sentence that says what to see.

**FR.** Remplacer « Ventes par région » par une phrase qui dit ce qu'il faut voir.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VISUAL_LIST}}` | Visual list | Liste des visuels | 4 cards, 1 line chart, 1 matrix · 4 cartes, 1 courbe, 1 matrice |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Replace "Sales by region" with a sentence that says what to see.

# Data supplied
- Visual list: {{VISUAL_LIST}}
- Indicator values: {{KPI_VALUES}}

# Method
1. For each visual in {{VISUAL_LIST}}, find the main fact in {{KPI_VALUES}}.
2. Write a title of twelve words at most, with a figure.
3. Move the technical description to the subtitle.
4. Flag visuals without a conclusion: remove them?

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of before, after, subtitle, status.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Remplacer « Ventes par région » par une phrase qui dit ce qu'il faut voir.

# Données fournies
- Liste des visuels : {{VISUAL_LIST}}
- Valeurs des indicateurs : {{KPI_VALUES}}

# Méthode
1. Pour chaque visuel de {{VISUAL_LIST}}, trouve le fait principal dans {{KPI_VALUES}}.
2. Écris un titre de douze mots au plus, avec un chiffre.
3. Déplace la description technique en sous-titre.
4. Signale les visuels sans conclusion : à supprimer ?

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau avant, après, sous-titre, statut.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of before, after, subtitle, status.

**FR.** Tableau avant, après, sous-titre, statut.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Before: "Turnover by department". After: "Support loses 35% of its staff, the others less than 11%".

**FR.** Avant : « Turnover par service ». Après : « Le Support perd 35 % de son effectif, les autres moins de 11 % ».

## VALIDATION · VALIDATION

**EN.** The title stays true when the filter changes, or it is dynamic.

**FR.** Le titre reste vrai si l'on change le filtre, ou il est dynamique.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Announcing a cause the chart does not show.
- Freezing a title on a filterable page.

**FR**

- Annoncer une cause que le graphique ne montre pas.
- Figer un titre sur une page filtrable.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If you cannot write the title, the chart has nothing to say.
>
> **FR.** Si vous n'arrivez pas à écrire le titre, le graphique n'a rien à dire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-016](../../06-DAX/prompts/GR-DAX-016.md) · Make titles and measures dynamic · Rendre les titres et mesures dynamiques
- [GR-GEN-007](../../01-General-AI/prompts/GR-GEN-007.md) · Turn technical text into plain language · Transformer un texte technique en langage clair
- [GR-XLS-050](../../04-Excel/prompts/GR-XLS-050.md) · Analyse sales by region and product · Analyser des ventes par région et produit

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
