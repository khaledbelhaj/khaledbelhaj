# GR-XLS-012 · Replace legacy array formulas

### Remplacer des formules matricielles héritées

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-012)

| Field | Value |
|---|---|
| **ID** | GR-XLS-012 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Modernise Ctrl+Shift+Enter formulas without changing the result.

**FR.** Moderniser des formules validées par Ctrl+Maj+Entrée sans changer le résultat.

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
Modernise Ctrl+Shift+Enter formulas without changing the result.

# Data supplied
- Excel formula: {{EXCEL_FORMULA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Explain step by step what {{EXCEL_FORMULA}} computes.
2. Give the Microsoft 365 version, then the compatible SUMPRODUCT version.
3. Compare readability, speed and risk.
4. Flag the effect of the @ operator on opening.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Explanation, two versions, choice table.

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
Moderniser des formules validées par Ctrl+Maj+Entrée sans changer le résultat.

# Données fournies
- Formule Excel : {{EXCEL_FORMULA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Explique ce que calcule {{EXCEL_FORMULA}} étape par étape.
2. Donne la version Microsoft 365, puis la version SOMMEPROD compatible.
3. Compare lisibilité, vitesse et risque.
4. Signale l'effet de l'opérateur @ à l'ouverture.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Explication, deux versions, tableau de choix.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Explanation, two versions, choice table.

**FR.** Explication, deux versions, tableau de choix.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `{=SUM(IF(A2:A100="North",B2:B100*C2:C100))}` becomes `=SUMPRODUCT((A2:A100="North")*B2:B100*C2:C100)`.

**FR.** `{=SOMME(SI(A2:A100="Nord";B2:B100*C2:C100))}` devient `=SOMMEPROD((A2:A100="Nord")*B2:B100*C2:C100)`.

## VALIDATION · VALIDATION

**EN.** Both versions match overall and on one filter.

**FR.** Les deux versions sont égales sur l'ensemble et sur un filtre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Applying the formula to entire columns.
- Typing the braces by hand.

**FR**

- Appliquer la formule à des colonnes entières.
- Taper les accolades à la main.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMPRODUCT | SOMMEPROD | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Do not modernise a file that colleagues still open in 2016.
>
> **FR.** Ne modernisez pas un fichier que des collègues ouvrent encore en 2016.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-007](../../18-Power-Automate/prompts/GR-PAU-007.md) · Speed up a slow flow · Accélérer un flux trop lent
- [GR-AUT-003](../../17-Automation/prompts/GR-AUT-003.md) · Modernise a slow macro · Moderniser une macro lente
- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
