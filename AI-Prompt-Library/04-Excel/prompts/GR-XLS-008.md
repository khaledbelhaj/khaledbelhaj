# GR-XLS-008 · Clarify a long formula with LET

### Clarifier une longue formule avec LET

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-008)

| Field | Value |
|---|---|
| **ID** | GR-XLS-008 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Rewrite an unreadable formula as named steps computed only once.

**FR.** Réécrire une formule illisible en étapes nommées, calculées une seule fois.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULA}}` | Excel formula | Formule Excel | =SUMIFS(D:D,B:B,"South") · =SUMIFS(D:D,B:B,"Sud") |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Rewrite an unreadable formula as named steps computed only once.

# Data supplied
- Excel formula: {{EXCEL_FORMULA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Break {{EXCEL_FORMULA}} down and spot repeated fragments.
2. Name each step with a business word.
3. Write the LET version over several lines.
4. Show how to display an intermediate step for debugging.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
LET formula, name dictionary, helper-column solution for 2016.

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
Réécrire une formule illisible en étapes nommées, calculées une seule fois.

# Données fournies
- Formule Excel : {{EXCEL_FORMULA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Découpe {{EXCEL_FORMULA}} et repère les fragments répétés.
2. Nomme chaque étape avec un mot métier.
3. Écris la version LET sur plusieurs lignes.
4. Montre comment afficher une étape intermédiaire pour déboguer.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule LET, dictionnaire des noms, solution à colonnes d'aide pour 2016.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** LET formula, name dictionary, helper-column solution for 2016.

**FR.** Formule LET, dictionnaire des noms, solution à colonnes d'aide pour 2016.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=LET(sales,SUM(B2:B13),cost,SUM(C2:C13),IF(sales=0,"",(sales-cost)/sales))`

**FR.** `=LET(ventes;SOMME(B2:B13);cout;SOMME(C2:C13);SI(ventes=0;"";(ventes-cout)/ventes))`

## VALIDATION · VALIDATION

**EN.** Replace the final result with each name in turn.

**FR.** Remplacez le résultat final par chaque nom, l'un après l'autre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Choosing names like x and y.
- Sharing the file with colleagues on Excel 2019.

**FR**

- Choisir des noms comme x et y.
- Partager le fichier avec des collègues en Excel 2019.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| LET | LET | Excel 2021, Microsoft 365 | Named helper columns · Colonnes d'aide nommées |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** LET does not make a calculation more accurate. It makes the error visible, which is already a lot.
>
> **FR.** LET ne rend pas un calcul plus juste. Il rend l'erreur visible, ce qui est déjà beaucoup.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-009](GR-XLS-009.md) · Create a custom function with LAMBDA · Créer une fonction personnalisée avec LAMBDA
- [GR-XLS-070](GR-XLS-070.md) · Explain a long formula · Expliquer une formule longue
- [GR-ENG-003](../../02-Prompt-Engineering/prompts/GR-ENG-003.md) · Clarify the hidden goal of a request · Clarifier l'objectif caché d'une demande

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
