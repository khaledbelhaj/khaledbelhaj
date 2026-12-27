# GR-PQ-006 · Write a documented custom M function

### Écrire une fonction M personnalisée et documentée

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-006)

| Field | Value |
|---|---|
| **ID** | GR-PQ-006 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Create a reusable function with types, defaults and a clear error message.

**FR.** Créer une fonction réutilisable avec types, valeurs par défaut et message d'erreur clair.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPEATED_LOGIC}}` | Repeated logic | Logique répétée | Same text cleaning in 9 queries · Même nettoyage de texte dans 9 requêtes |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create a reusable function with types, defaults and a clear error message.

# Data supplied
- Repeated logic: {{REPEATED_LOGIC}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. Define input, output and edge cases of {{REPEATED_LOGIC}}.
2. Write the function with typed parameters and an optional one if useful.
3. Add documentation visible in the editor (Documentation.Name, Description, Examples).
4. Test on {{SAMPLE_ROWS}} including a null case.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Function code, sample call, test table.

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
Créer une fonction réutilisable avec types, valeurs par défaut et message d'erreur clair.

# Données fournies
- Logique répétée : {{REPEATED_LOGIC}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Définis entrée, sortie et cas limites de {{REPEATED_LOGIC}}.
2. Écris la fonction avec paramètres typés et paramètre facultatif si utile.
3. Ajoute la documentation visible dans l'éditeur (Documentation.Name, Description, Examples).
4. Teste sur {{SAMPLE_ROWS}} avec un cas nul.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code de la fonction, exemple d'appel, tableau de tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Function code, sample call, test table.

**FR.** Code de la fonction, exemple d'appel, tableau de tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `(amount as nullable text) as nullable number => if amount = null then null else Number.From(Text.Remove(amount, {" ", "T", "N", "D"}), "fr-FR")` turns "12 500,50 TND" into 12500.5.

**FR.** `(amount as nullable text) as nullable number => if amount = null then null else Number.From(Text.Remove(amount, {" ", "T", "N", "D"}), "fr-FR")` transforme « 12 500,50 TND » en 12500,5.

## VALIDATION · VALIDATION

**EN.** Call the function with null, empty and an extreme value.

**FR.** Appelez la fonction avec null, vide et une valeur extrême.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Depending on a step outside the function.
- Ignoring number culture.

**FR**

- Dépendre d'une étape extérieure à la fonction.
- Ignorer la culture des nombres.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Always state the culture. The same query gives 1.5 or 15 depending on the computer.
>
> **FR.** Précisez toujours la culture. La même requête donne 1,5 ou 15 selon le poste.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-009](../../04-Excel/prompts/GR-XLS-009.md) · Create a custom function with LAMBDA · Créer une fonction personnalisée avec LAMBDA
- [GR-DAX-030](../../06-DAX/prompts/GR-DAX-030.md) · Convert measures into reusable DAX functions · Convertir des mesures en fonctions DAX réutilisables
- [GR-ENG-011](../../02-Prompt-Engineering/prompts/GR-ENG-011.md) · Add good examples to a prompt · Ajouter de bons exemples à un prompt

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
