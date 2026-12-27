# GR-PQ-007 · Decide what to do with null values

### Décider du sort des valeurs nulles

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-007)

| Field | Value |
|---|---|
| **ID** | GR-PQ-007 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Choose for each column whether to keep, replace, fill or reject null values.

**FR.** Choisir pour chaque colonne entre garder, remplacer, compléter ou rejeter les valeurs nulles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COLUMN_PROFILE}}` | Column profile | Profil des colonnes | City: 12 values, 2% blank · Ville : 12 valeurs, 2 % de vides |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose for each column whether to keep, replace, fill or reject null values.

# Data supplied
- Column profile: {{COLUMN_PROFILE}}
- Business rules: {{BUSINESS_RULES}}

# Method
1. For each column in {{COLUMN_PROFILE}}, separate "unknown", "not applicable" and "zero".
2. Suggest a treatment consistent with {{BUSINESS_RULES}}.
3. Write the matching M code.
4. Show the effect of the choice on an average.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of column, meaning of null, treatment, code, effect.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste Power Query qui écrit un code M clair et robuste.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Choisir pour chaque colonne entre garder, remplacer, compléter ou rejeter les valeurs nulles.

# Données fournies
- Profil des colonnes : {{COLUMN_PROFILE}}
- Règles métier : {{BUSINESS_RULES}}

# Méthode
1. Pour chaque colonne de {{COLUMN_PROFILE}}, distingue « inconnu », « non applicable » et « zéro ».
2. Propose un traitement en accord avec {{BUSINESS_RULES}}.
3. Écris le code M correspondant.
4. Montre l'effet du choix sur une moyenne.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau colonne, sens du nul, traitement, code, effet.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of column, meaning of null, treatment, code, effect.

**FR.** Tableau colonne, sens du nul, traitement, code, effet.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Scores 4, 5 and null: average 4.5. Replacing null with 0: 3. Satisfaction collapses for no reason.

**FR.** Notes 4, 5 et nul : moyenne 4,5. En remplaçant le nul par 0 : 3. La satisfaction s'effondre sans raison.

## VALIDATION · VALIDATION

**EN.** Recompute a known average before and after treatment.

**FR.** Recalculez une moyenne connue avant et après traitement.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Replacing every null with 0 in one move.
- Mixing up empty text and null.

**FR**

- Remplacer tous les nuls par 0 d'un seul geste.
- Confondre texte vide et null.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "Unknown" is information. Show it instead of covering it up.
>
> **FR.** « Inconnu » est une information. Affichez-la au lieu de la maquiller.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-002](../../08-Data-Analysis/prompts/GR-DAT-002.md) · Handle missing values methodically · Traiter les valeurs manquantes avec méthode
- [GR-XLS-023](../../04-Excel/prompts/GR-XLS-023.md) · Profile an unknown table in five minutes · Profiler un tableau inconnu en cinq minutes
- [GR-XLS-018](../../04-Excel/prompts/GR-XLS-018.md) · Find duplicates and decide which to keep · Repérer les doublons et décider lequel garder

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
