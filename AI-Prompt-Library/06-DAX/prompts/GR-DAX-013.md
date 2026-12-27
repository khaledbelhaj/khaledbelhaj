# GR-DAX-013 · Create dynamic Top N rankings with "Others"

### Créer des classements dynamiques Top N avec « Autres »

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-013)

| Field | Value |
|---|---|
| **ID** | GR-DAX-013 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Show the top N items and group the rest without losing the total.

**FR.** Afficher les N premiers éléments et regrouper le reste sans perdre le total.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{ANALYSIS_DIMENSION}}` | Analysis dimension | Axe d'analyse | Region · Région |
| `{{TOP_N}}` | Number of items to keep | Nombre d'éléments à garder | 10 · 10 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show the top N items and group the rest without losing the total.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Analysis dimension: {{ANALYSIS_DIMENSION}}
- Number of items to keep: {{TOP_N}}

# Method
1. Create the parameter to choose N, with {{TOP_N}} as default.
2. Add an "Others" row to {{ANALYSIS_DIMENSION}} and explain where to create it.
3. Write the measure switching between detail and remainder.
4. Sort "Others" last.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table, parameter, measure, sort setting.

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
Afficher les N premiers éléments et regrouper le reste sans perdre le total.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Axe d'analyse : {{ANALYSIS_DIMENSION}}
- Nombre d'éléments à garder : {{TOP_N}}

# Méthode
1. Crée le paramètre permettant de choisir N, avec {{TOP_N}} par défaut.
2. Ajoute une ligne « Autres » à {{ANALYSIS_DIMENSION}} et explique où la créer.
3. Écris la mesure qui bascule entre détail et reste.
4. Trie « Autres » en dernier.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table, paramètre, mesure, réglage de tri.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table, parameter, measure, sort setting.

**FR.** Table, paramètre, mesure, réglage de tri.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** N = 5: five customers, then "Others"; the six rows add up to the total.

**FR.** N = 5 : cinq clients, puis « Autres » ; la somme des six lignes redonne le total.

## VALIDATION · VALIDATION

**EN.** Move N from 3 to 20: the total must never change.

**FR.** Faites varier N de 3 à 20 : le total ne doit jamais bouger.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using the visual Top N filter, which changes the displayed total.
- Forgetting to handle ties.

**FR**

- Utiliser le filtre Top N du visuel, qui change le total affiché.
- Oublier de traiter les ex æquo.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Without an "Others" row, a Top 10 lies by omission.
>
> **FR.** Sans la ligne « Autres », un Top 10 ment par omission.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-018](GR-DAX-018.md) · Use field parameters · Exploiter les paramètres de champs
- [GR-XPB-020](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-020.md) · Move Excel parameters to Power BI · Déplacer des paramètres Excel vers des paramètres Power BI
- [GR-ENG-002](../../02-Prompt-Engineering/prompts/GR-ENG-002.md) · Find what is missing in a prompt · Trouver les informations manquantes d'un prompt

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
