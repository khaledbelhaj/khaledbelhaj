# GR-XLS-009 · Create a custom function with LAMBDA

### Créer une fonction personnalisée avec LAMBDA

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-009)

| Field | Value |
|---|---|
| **ID** | GR-XLS-009 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Turn a repeated calculation into a named function, without a macro.

**FR.** Transformer un calcul répété en fonction nommée, sans macro.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPEATED_LOGIC}}` | Repeated logic | Logique répétée | Same text cleaning in 9 queries · Même nettoyage de texte dans 9 requêtes |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn a repeated calculation into a named function, without a macro.

# Data supplied
- Repeated logic: {{REPEATED_LOGIC}}
- Sample rows: {{SAMPLE_ROWS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Define the parameters and result of {{REPEATED_LOGIC}}.
2. Write the LAMBDA, first tested in a cell with arguments.
3. Give name, comment and Name Manager steps.
4. Check on {{SAMPLE_ROWS}}.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Test formula, named definition, documentation, 2016 solution.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Transformer un calcul répété en fonction nommée, sans macro.

# Données fournies
- Logique répétée : {{REPEATED_LOGIC}}
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis paramètres et résultat de {{REPEATED_LOGIC}}.
2. Écris la LAMBDA, d'abord testée dans une cellule avec des arguments.
3. Donne nom, commentaire et étapes dans le Gestionnaire de noms.
4. Vérifie sur {{SAMPLE_ROWS}}.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule de test, définition nommée, documentation, solution 2016.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Test formula, named definition, documentation, 2016 solution.

**FR.** Formule de test, définition nommée, documentation, solution 2016.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=LAMBDA(net,rate,ROUND(net*(1+rate),2))(100,0.19)` returns 119; saved as `GROSS`.

**FR.** `=LAMBDA(ht;taux;ARRONDI(ht*(1+taux);2))(100;0,19)` renvoie 119 ; enregistrée sous `TTC`.

## VALIDATION · VALIDATION

**EN.** Open a copy of the file on another computer and test the name.

**FR.** Ouvrez une copie du fichier sur un autre poste et testez le nom.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Thinking the name follows you into every workbook.
- Creating recursion without a stop condition.

**FR**

- Croire que le nom suit dans tous les classeurs.
- Créer une récursivité sans condition d'arrêt.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| LAMBDA | LAMBDA | Excel 2024, Microsoft 365 | Repeated formula in a helper column, or a VBA function · Formule répétée dans une colonne d'aide, ou fonction VBA |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep a "library" workbook with your LAMBDAs and their tests.
>
> **FR.** Gardez un classeur « bibliothèque » avec vos LAMBDA et leurs tests.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-006](../../05-Power-Query/prompts/GR-PQ-006.md) · Write a documented custom M function · Écrire une fonction M personnalisée et documentée
- [GR-DAX-030](../../06-DAX/prompts/GR-DAX-030.md) · Convert measures into reusable DAX functions · Convertir des mesures en fonctions DAX réutilisables
- [GR-DAX-003](../../06-DAX/prompts/GR-DAX-003.md) · Explain filter context step by step · Expliquer le contexte de filtre pas à pas

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
