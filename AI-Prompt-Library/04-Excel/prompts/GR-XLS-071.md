# GR-XLS-071 · Solve an Excel error (#N/A, #REF!, #VALUE!)

### Résoudre une erreur Excel (#N/A, #REF!, #VALEUR!)

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-071)

| Field | Value |
|---|---|
| **ID** | GR-XLS-071 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Identify the cause of an error and fix it instead of hiding it.

**FR.** Identifier la cause d'une erreur et la corriger au lieu de la masquer.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULA}}` | Excel formula | Formule Excel | =SUMIFS(D:D,B:B,"South") · =SUMIFS(D:D,B:B,"Sud") |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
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
Identify the cause of an error and fix it instead of hiding it.

# Data supplied
- Excel formula: {{EXCEL_FORMULA}}
- Error message: {{ERROR_MESSAGE}}
- Sample rows: {{SAMPLE_ROWS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Explain what {{ERROR_MESSAGE}} means in this formula.
2. Give three causes ranked by likelihood with a test for each.
3. Fix the selected cause.
4. Say whether the error should stay visible.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Meaning, causes and tests, fix, display advice.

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
Identifier la cause d'une erreur et la corriger au lieu de la masquer.

# Données fournies
- Formule Excel : {{EXCEL_FORMULA}}
- Message d'erreur : {{ERROR_MESSAGE}}
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Explique ce que signifie {{ERROR_MESSAGE}} dans cette formule.
2. Donne trois causes classées par probabilité avec le test de chacune.
3. Corrige la cause retenue.
4. Dis si l'erreur doit rester visible.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Sens, causes et tests, correction, recommandation d'affichage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Meaning, causes and tests, fix, display advice.

**FR.** Sens, causes et tests, correction, recommandation d'affichage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** #N/A although the value exists: `=ISTEXT(A2)` true on one side, false on the other. Different types.

**FR.** #N/A alors que la valeur existe : `=ESTTEXTE(A2)` vrai d'un côté, faux de l'autre. Types différents.

## VALIDATION · VALIDATION

**EN.** The fix also works on the next row.

**FR.** La correction marche aussi sur la ligne suivante.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Wrapping the whole formula in IFERROR.
- Retyping the value by hand.

**FR**

- Envelopper toute la formule dans SIERREUR.
- Retaper la valeur à la main.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| IFNA | SI.NON.DISP | Excel 2016 or earlier | Available · Disponible |
| ISTEXT | ESTTEXTE | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Prefer IFNA to IFERROR: it lets other errors show.
>
> **FR.** Préférez SI.NON.DISP à SIERREUR : il laisse apparaître les autres erreurs.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-002](../../06-DAX/prompts/GR-DAX-002.md) · Fix a DAX measure that returns an error · Corriger une mesure DAX qui renvoie une erreur
- [GR-SCM-003](../../14-Supply-Chain/prompts/GR-SCM-003.md) · Analyse stock-outs · Analyser les ruptures de stock
- [GR-AUT-002](../../17-Automation/prompts/GR-AUT-002.md) · Debug a VBA macro · Déboguer une macro VBA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
