# GR-PQ-018 · Build a clean dimension from a dirty column

### Créer une dimension propre à partir d'une colonne sale

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-018)

| Field | Value |
|---|---|
| **ID** | GR-PQ-018 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Replace hundreds of variants with a maintainable mapping table.

**FR.** Remplacer des centaines de variantes par une table de correspondance maintenable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COLUMN_VALUES}}` | Column values | Valeurs de la colonne | Tunis, tunis, TUNIS, Tunis (space) · Tunis, tunis, TUNIS, Tunis (espace) |
| `{{REFERENCE_LIST}}` | Reference list | Liste de référence | Tunis, Sfax, Sousse, Bizerte · Tunis, Sfax, Sousse, Bizerte |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Replace hundreds of variants with a maintainable mapping table.

# Data supplied
- Column values: {{COLUMN_VALUES}}
- Reference list: {{REFERENCE_LIST}}

# Method
1. Group the variants in {{COLUMN_VALUES}} and count their frequency.
2. Map each one to {{REFERENCE_LIST}} and note ambiguous cases.
3. Produce the variant to official value mapping.
4. Write M code that applies it and lists unknown variants.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mapping table, M code, list of unknowns.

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
Remplacer des centaines de variantes par une table de correspondance maintenable.

# Données fournies
- Valeurs de la colonne : {{COLUMN_VALUES}}
- Liste de référence : {{REFERENCE_LIST}}

# Méthode
1. Regroupe les variantes de {{COLUMN_VALUES}} et compte leur fréquence.
2. Associe chacune à {{REFERENCE_LIST}} et note les cas ambigus.
3. Produis la table de correspondance variante, valeur officielle.
4. Écris le code M qui l'applique et liste les variantes inconnues.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table de correspondance, code M, liste des inconnus.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mapping table, M code, list of unknowns.

**FR.** Table de correspondance, code M, liste des inconnus.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Tuniss", "TUNIS", "tunis " become "Tunis"; "Souse" becomes "Sousse", to be confirmed.

**FR.** « Tuniss », « TUNIS », « tunis  » deviennent « Tunis » ; « Souse » devient « Sousse », à confirmer.

## VALIDATION · VALIDATION

**EN.** Zero unknown values after applying it, otherwise the list must show up.

**FR.** Zéro valeur inconnue après application, sinon la liste doit s'afficher.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stacking 80 "Replace Values" steps.
- Letting the AI settle ambiguous cases.

**FR**

- Empiler 80 étapes « Remplacer les valeurs ».
- Laisser l'IA trancher les cas ambigus.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Put the mapping table in the hands of the business, in a file they can edit.
>
> **FR.** Mettez la table de correspondance entre les mains du métier, dans un fichier qu'il peut modifier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-025](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-025.md) · Centralise mapping tables · Centraliser des tables de correspondance
- [GR-PQ-007](GR-PQ-007.md) · Decide what to do with null values · Décider du sort des valeurs nulles
- [GR-XLS-017](../../04-Excel/prompts/GR-XLS-017.md) · Clean a file before analysis · Nettoyer un fichier avant analyse

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
