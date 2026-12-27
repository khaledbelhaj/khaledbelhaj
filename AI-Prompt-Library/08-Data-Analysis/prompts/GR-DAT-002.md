# GR-DAT-002 · Handle missing values methodically

### Traiter les valeurs manquantes avec méthode

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-002)

| Field | Value |
|---|---|
| **ID** | GR-DAT-002 |
| **CATEGORY** | Data Analysis · Explore and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Choose for each column between leaving blank, excluding or estimating.

**FR.** Choisir pour chaque colonne entre laisser vide, exclure ou estimer.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COLUMN_PROFILE}}` | Column profile | Profil des colonnes | City: 12 values, 2% blank · Ville : 12 valeurs, 2 % de vides |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose for each column between leaving blank, excluding or estimating.

# Data supplied
- Column profile: {{COLUMN_PROFILE}}
- Business questions: {{BUSINESS_QUESTIONS}}

# Method
1. Look for whether absence is random or linked to a group.
2. Compare each treatment's effect on the result.
3. Recommend a choice per column.
4. Keep a flag for filled values.

# Rules
- Never replace a blank with zero without a business reason.
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of column, likely cause, treatment, effect, caveat.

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
Choisir pour chaque colonne entre laisser vide, exclure ou estimer.

# Données fournies
- Profil des colonnes : {{COLUMN_PROFILE}}
- Questions métier : {{BUSINESS_QUESTIONS}}

# Méthode
1. Cherche si l'absence est aléatoire ou liée à un groupe.
2. Compare les effets de chaque traitement sur le résultat.
3. Recommande un choix par colonne.
4. Garde un indicateur des valeurs complétées.

# Règles
- Ne remplace jamais un vide par zéro sans justification métier.
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table colonne, cause probable, traitement, effet, réserve.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of column, likely cause, treatment, effect, caveat.

**FR.** Table colonne, cause probable, traitement, effet, réserve.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** September blank for a single department: file not received, not zero spending.

**FR.** Septembre vide pour un seul service : fichier non reçu, pas une dépense nulle.

## VALIDATION · VALIDATION

**EN.** Redo the calculation with another treatment: does the conclusion hold?

**FR.** Refaites le calcul avec un autre traitement : la conclusion tient-elle ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Replacing everything by the average.
- Deleting rows and not saying so.

**FR**

- Tout remplacer par la moyenne.
- Supprimer les lignes et ne pas le dire.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The question is not "how many" but "why is it missing?".
>
> **FR.** La question n'est pas « combien », mais « pourquoi manque-t-il ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-007](../../05-Power-Query/prompts/GR-PQ-007.md) · Decide what to do with null values · Décider du sort des valeurs nulles
- [GR-GOV-007](../../21-AI-Governance/prompts/GR-GOV-007.md) · Look for bias in an AI result · Rechercher des biais dans un résultat d'IA
- [GR-DAX-020](../../06-DAX/prompts/GR-DAX-020.md) · Choose between measure, calculated column and Power Query · Choisir entre mesure, colonne calculée et Power Query

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
