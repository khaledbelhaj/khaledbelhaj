# GR-DAX-011 · Segment into ABC classes with adjustable thresholds

### Segmenter en classes ABC avec des seuils réglables

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-011)

| Field | Value |
|---|---|
| **ID** | GR-DAX-011 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Classify products or customers as A, B or C without freezing the class in a column.

**FR.** Classer produits ou clients en A, B et C sans figer la classe dans une colonne.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{ANALYSIS_DIMENSION}}` | Analysis dimension | Axe d'analyse | Region · Région |
| `{{CLASS_THRESHOLDS}}` | Class thresholds | Seuils des classes | A up to 80%, B up to 95% · A jusqu'à 80 %, B jusqu'à 95 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Classify products or customers as A, B or C without freezing the class in a column.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Analysis dimension: {{ANALYSIS_DIMENSION}}
- Class thresholds: {{CLASS_THRESHOLDS}}

# Method
1. Compare both approaches: calculated column (static) and measure (dynamic).
2. Write the version that fits {{CLASS_THRESHOLDS}}.
3. Create the disconnected class table and the sales-by-class measure.
4. State the performance cost.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Choice table, code for tables and measures, reading example.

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
Classer produits ou clients en A, B et C sans figer la classe dans une colonne.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Axe d'analyse : {{ANALYSIS_DIMENSION}}
- Seuils des classes : {{CLASS_THRESHOLDS}}

# Méthode
1. Compare les deux approches : colonne calculée (statique) et mesure (dynamique).
2. Écris la version adaptée à {{CLASS_THRESHOLDS}}.
3. Crée la table déconnectée des classes et la mesure de ventes par classe.
4. Précise le coût en performance.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de choix, code des tables et mesures, exemple de lecture.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Choice table, code for tables and measures, reading example.

**FR.** Tableau de choix, code des tables et mesures, exemple de lecture.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Thresholds 70/90: a product with a cumulative share of 68% is A, 85% is B, 97% is C.

**FR.** Seuils 70/90 : un produit dont la part cumulée est 68 % est A, 85 % est B, 97 % est C.

## VALIDATION · VALIDATION

**EN.** Sales A + B + C must give back the filtered total.

**FR.** La somme des ventes A + B + C doit redonner le total filtré.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Letting the class change with every filter without warning.
- Ranking on revenue when the question is about margin.

**FR**

- Laisser la classe changer à chaque filtre sans prévenir.
- Classer sur le chiffre d'affaires quand la question porte sur la marge.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask what class C will be used for. If nobody knows, do not build it.
>
> **FR.** Demandez à quoi servira la classe C. Si personne ne sait, n'en faites pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-020](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-020.md) · Move Excel parameters to Power BI · Déplacer des paramètres Excel vers des paramètres Power BI
- [GR-XLS-004](../../04-Excel/prompts/GR-XLS-004.md) · Look up in a band table · Chercher dans une grille de tranches
- [GR-DAT-007](../../08-Data-Analysis/prompts/GR-DAT-007.md) · Segment customers usefully · Segmenter des clients de façon utile

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
