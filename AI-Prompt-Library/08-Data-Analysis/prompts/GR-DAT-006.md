# GR-DAT-006 · Design an honest before-and-after test

### Concevoir un test avant et après honnête

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-006)

| Field | Value |
|---|---|
| **ID** | GR-DAT-006 |
| **CATEGORY** | Data Analysis · Explore and understand |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Measure an action's effect with a comparison group.

**FR.** Mesurer l'effet d'une action avec un groupe de comparaison.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ACTION_DESCRIPTION}}` | Action taken or planned | Action menée ou prévue | Training of the Sousse branch in March · Formation de l'agence de Sousse en mars |
| `{{TARGET_MEASURE}}` | Target measure | Mesure visée | Response time · Délai de réponse |
| `{{AVAILABLE_DATA}}` | Available data | Données disponibles | Sales and tickets since 2023 · Ventes et tickets depuis 2023 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure an action's effect with a comparison group.

# Data supplied
- Action taken or planned: {{ACTION_DESCRIPTION}}
- Target measure: {{TARGET_MEASURE}}
- Available data: {{AVAILABLE_DATA}}

# Method
1. Write the hypothesis and useful threshold before looking at data.
2. Choose a comparable group untouched by the action.
3. Compute the difference in differences.
4. List what else changed at the same time.

# Rules
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Protocol, calculation, limits, decision rule.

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
Mesurer l'effet d'une action avec un groupe de comparaison.

# Données fournies
- Action menée ou prévue : {{ACTION_DESCRIPTION}}
- Mesure visée : {{TARGET_MEASURE}}
- Données disponibles : {{AVAILABLE_DATA}}

# Méthode
1. Écris l'hypothèse et le seuil utile avant de regarder les données.
2. Choisis un groupe comparable non touché par l'action.
3. Calcule la différence des différences.
4. Liste ce qui a changé en même temps.

# Règles
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Protocole, calcul, limites, règle de décision.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Protocol, calculation, limits, decision rule.

**FR.** Protocole, calcul, limites, règle de décision.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Trained branch: −12 minutes. Comparable branch: −7. Attributable effect: about −5 minutes.

**FR.** Agence formée : −12 minutes. Agence comparable : −7. Effet attribuable : environ −5 minutes.

## VALIDATION · VALIDATION

**EN.** Both groups moved the same way before the action.

**FR.** Les deux groupes évoluaient de la même façon avant l'action.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing before and after without a control.
- Choosing the convenient period.

**FR**

- Comparer avant et après sans témoin.
- Choisir la période qui arrange.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write in advance what would make you say "it did not work".
>
> **FR.** Écrivez à l'avance ce qui vous ferait dire « cela n'a pas marché ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-017](../../06-DAX/prompts/GR-DAX-017.md) · Design calculation groups · Concevoir des groupes de calcul
- [GR-XPB-007](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-007.md) · Compare Excel and Power BI results · Comparer les résultats d'Excel et de Power BI
- [GR-TRN-012](../../19-Training-Education/prompts/GR-TRN-012.md) · Measure the real effect of training · Mesurer l'effet réel d'une formation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
