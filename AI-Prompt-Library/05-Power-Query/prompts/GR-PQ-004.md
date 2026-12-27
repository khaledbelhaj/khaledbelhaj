# GR-PQ-004 · Flatten nested JSON into tables

### Déplier un fichier JSON imbriqué en tables

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-004)

| Field | Value |
|---|---|
| **ID** | GR-PQ-004 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Convert a JSON response into one or several tables at the right grain.

**FR.** Convertir une réponse JSON en une ou plusieurs tables au bon grain.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{JSON_SAMPLE}}` | JSON sample | Extrait JSON | {"id":1,"lines":[{"sku":"A","qty":2}]} · {"id":1,"lines":[{"sku":"A","qty":2}]} |
| `{{TARGET_SCHEMA}}` | Target schema | Schéma cible | Date, Customer, Amount · Date, Client, Montant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Convert a JSON response into one or several tables at the right grain.

# Data supplied
- JSON sample: {{JSON_SAMPLE}}
- Target schema: {{TARGET_SCHEMA}}

# Method
1. Describe the tree in {{JSON_SAMPLE}}: objects, lists, levels.
2. Decide whether one table or several are needed so that amounts are not duplicated.
3. Write M code that expands without failing when a field is missing.
4. Type columns to match {{TARGET_SCHEMA}}.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Tree outline, grain decision, M code per table.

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
Convertir une réponse JSON en une ou plusieurs tables au bon grain.

# Données fournies
- Extrait JSON : {{JSON_SAMPLE}}
- Schéma cible : {{TARGET_SCHEMA}}

# Méthode
1. Décris l'arborescence de {{JSON_SAMPLE}} : objets, listes, niveaux.
2. Décide s'il faut une table ou plusieurs pour éviter de dupliquer les montants.
3. Écris le code M qui déplie sans échouer quand un champ manque.
4. Type les colonnes selon {{TARGET_SCHEMA}}.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma de l'arbre, choix du grain, code M par table.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Tree outline, grain decision, M code per table.

**FR.** Schéma de l'arbre, choix du grain, code M par table.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** An order of 100 with 3 lines, flattened into one table, would show 300. Use one order table and one line table.

**FR.** Une commande de 100 avec 3 lignes, dépliée en une table, afficherait 300. Il faut une table commande et une table ligne.

## VALIDATION · VALIDATION

**EN.** The order total is the same before and after expansion.

**FR.** Le total des commandes avant et après dépliage est identique.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Expanding two sibling lists and creating a Cartesian product.
- Hard-coding the field list.

**FR**

- Déplier deux listes sœurs et créer un produit cartésien.
- Coder en dur la liste des champs.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look for the grain before the code: what does one row stand for?
>
> **FR.** Cherchez le grain avant le code : une ligne représente quoi ?

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-001](../../03-Power-BI/prompts/GR-PBI-001.md) · Design a star schema from raw tables · Concevoir un modèle en étoile à partir de tables brutes
- [GR-VIZ-004](../../20-Data-Visualization/prompts/GR-VIZ-004.md) · Generate an accessible Power BI JSON theme · Générer un thème JSON Power BI accessible
- [GR-XLS-045](../../04-Excel/prompts/GR-XLS-045.md) · Convert amounts into several currencies · Convertir des montants en plusieurs devises

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
