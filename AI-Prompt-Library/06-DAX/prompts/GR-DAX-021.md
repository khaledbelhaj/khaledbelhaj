# GR-DAX-021 · Fix a matrix total that looks wrong

### Corriger un total de matrice qui paraît faux

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-021)

| Field | Value |
|---|---|
| **ID** | GR-DAX-021 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Decide whether the total is wrong or merely surprising, then act.

**FR.** Décider si le total est faux ou seulement surprenant, puis agir.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DAX_MEASURE}}` | DAX measure | Mesure DAX | Margin % = DIVIDE ( [Margin], [Net Sales] ) · Margin % = DIVIDE ( [Margin], [Net Sales] ) |
| `{{MATRIX_VALUES}}` | Matrix values | Valeurs de la matrice | Sales by region and month · Ventes par région et par mois |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide whether the total is wrong or merely surprising, then act.

# Data supplied
- DAX measure: {{DAX_MEASURE}}
- Matrix values: {{MATRIX_VALUES}}
- Model schema: {{MODEL_SCHEMA}}

# Method
1. Explain how the engine computes the total of {{DAX_MEASURE}} and why it differs from the sum of rows.
2. Say which total answers the business question.
3. If the sum of rows is wanted, write the SUMX over VALUES version.
4. Check with {{MATRIX_VALUES}}.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Verdict, explanation, corrected measure if needed.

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
Décider si le total est faux ou seulement surprenant, puis agir.

# Données fournies
- Mesure DAX : {{DAX_MEASURE}}
- Valeurs de la matrice : {{MATRIX_VALUES}}
- Schéma du modèle : {{MODEL_SCHEMA}}

# Méthode
1. Explique comment le moteur calcule le total de {{DAX_MEASURE}} et pourquoi il diffère de la somme des lignes.
2. Dis quel total répond à la question métier.
3. Si la somme des lignes est voulue, écris la version avec SUMX sur VALUES.
4. Vérifie avec {{MATRIX_VALUES}}.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Verdict, explication, mesure corrigée si nécessaire.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Verdict, explanation, corrected measure if needed.

**FR.** Verdict, explication, mesure corrigée si nécessaire.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Distinct customers: North 30, South 25, total 48. Correct, because 7 customers buy in both regions.

**FR.** Clients distincts : Nord 30, Sud 25, total 48. Correct, car 7 clients achètent dans les deux régions.

## VALIDATION · VALIDATION

**EN.** Rebuild the total from an itemised list of ids.

**FR.** Reconstituez le total avec une liste nominative d'identifiants.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forcing a sum on distinct customers.
- Adding percentages.

**FR**

- Forcer une somme sur des clients distincts.
- Additionner des pourcentages.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Before "fixing" a total, ask what it should say. Quite often it was right.
>
> **FR.** Avant de « réparer » un total, demandez ce qu'il doit dire. Une fois sur deux, il avait raison.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-002](GR-DAX-002.md) · Fix a DAX measure that returns an error · Corriger une mesure DAX qui renvoie une erreur
- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX
- [GR-XLS-007](../../04-Excel/prompts/GR-XLS-007.md) · Sum on several criteria · Totaliser selon plusieurs critères

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
