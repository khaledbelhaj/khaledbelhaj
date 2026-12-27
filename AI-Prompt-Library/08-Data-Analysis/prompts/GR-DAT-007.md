# GR-DAT-007 · Segment customers usefully

### Segmenter des clients de façon utile

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-007)

| Field | Value |
|---|---|
| **ID** | GR-DAT-007 |
| **CATEGORY** | Data Analysis · Advanced analyses |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Create groups that lead to different actions.

**FR.** Créer des groupes qui entraînent des actions différentes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATA_DESCRIPTION}}` | Data description | Description des données | 3,000 orders, 8 columns, 2024-2025 · 3 000 commandes, 8 colonnes, 2024-2025 |
| `{{SEGMENT_PURPOSE}}` | Purpose of segmentation | Usage de la segmentation | Choose whom to call first · Choisir qui appeler en premier |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create groups that lead to different actions.

# Data supplied
- Data description: {{DATA_DESCRIPTION}}
- Purpose of segmentation: {{SEGMENT_PURPOSE}}

# Method
1. Start from the planned action, not the algorithm.
2. Suggest a simple rule first: recency, frequency, amount.
3. Compare with statistical clustering and judge the gain.
4. Describe each group and its action.

# Rules
- Do not use any sensitive data (health, origin, opinions) to create a group.
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rule, size and value of groups, action, stability.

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
Créer des groupes qui entraînent des actions différentes.

# Données fournies
- Description des données : {{DATA_DESCRIPTION}}
- Usage de la segmentation : {{SEGMENT_PURPOSE}}

# Méthode
1. Pars de l'action prévue, pas de l'algorithme.
2. Propose d'abord une règle simple : récence, fréquence, montant.
3. Compare avec un regroupement statistique et juge le gain.
4. Décris chaque groupe et l'action associée.

# Règles
- N'utilise aucune donnée sensible (santé, origine, opinions) pour créer un groupe.
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Règle, taille et valeur des groupes, action, stabilité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rule, size and value of groups, action, stability.

**FR.** Règle, taille et valeur des groupes, action, stabilité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Large and silent" group: C044, C032 and C028, above the median and without an order for 90 days. Call this week.

**FR.** Groupe « gros et silencieux » : C044, C032 et C028, au-dessus de la médiane et sans commande depuis 90 jours. Appel cette semaine.

## VALIDATION · VALIDATION

**EN.** Most customers keep their group from one quarter to the next.

**FR.** La majorité des clients garde son groupe d'un trimestre à l'autre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating seven groups and one campaign.
- Giving a flattering name to an ill-defined group.

**FR**

- Créer sept groupes et une seule campagne.
- Donner un nom flatteur à un groupe mal défini.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If two groups get the same action, they are one group.
>
> **FR.** Si deux groupes reçoivent la même action, c'est un seul groupe.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-011](../../06-DAX/prompts/GR-DAX-011.md) · Segment into ABC classes with adjustable thresholds · Segmenter en classes ABC avec des seuils réglables
- [GR-ENG-013](../../02-Prompt-Engineering/prompts/GR-ENG-013.md) · Test a prompt's stability · Tester la stabilité d'un prompt
- [GR-SAL-004](../../12-Sales-Marketing/prompts/GR-SAL-004.md) · Detect customers at risk of leaving · Détecter les clients qui risquent de partir

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
