# GR-XLS-079 · Translate formulas between French and English

### Traduire des formules entre français et anglais

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-079)

| Field | Value |
|---|---|
| **ID** | GR-XLS-079 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Move a formula from one language to the other with the right separators.

**FR.** Passer une formule d'une langue à l'autre avec les bons séparateurs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULA}}` | Excel formula | Formule Excel | =SUMIFS(D:D,B:B,"South") · =SUMIFS(D:D,B:B,"Sud") |
| `{{SOURCE_LOCALE}}` | Source locale | Paramètres régionaux | fr-FR, decimal comma · fr-FR, virgule décimale |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move a formula from one language to the other with the right separators.

# Data supplied
- Excel formula: {{EXCEL_FORMULA}}
- Source locale: {{SOURCE_LOCALE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Translate each function name in {{EXCEL_FORMULA}}.
2. Adapt argument separators, decimals and format text.
3. Flag TEXT codes that change with the computer's language.
4. Recall that an .xlsx file translates itself on opening.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Translated formula, mapping table, warnings.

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
Passer une formule d'une langue à l'autre avec les bons séparateurs.

# Données fournies
- Formule Excel : {{EXCEL_FORMULA}}
- Paramètres régionaux : {{SOURCE_LOCALE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis chaque nom de fonction de {{EXCEL_FORMULA}}.
2. Adapte séparateurs d'arguments, décimales et textes de format.
3. Signale les codes de TEXTE qui changent selon la langue du poste.
4. Rappelle qu'un fichier .xlsx se traduit seul à l'ouverture.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule traduite, tableau des correspondances, points d'attention.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Translated formula, mapping table, warnings.

**FR.** Formule traduite, tableau des correspondances, points d'attention.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=IF(COUNTIF(A:A,B2)>0,"Yes","No")` gives `=SI(NB.SI(A:A;B2)>0;"Yes";"No")`. `TEXT(A1,"yyyy")` expects "aaaa" on a French computer.

**FR.** `=SI(NB.SI(A:A;B2)>0;"Oui";"Non")` donne `=IF(COUNTIF(A:A,B2)>0,"Oui","Non")`. `TEXTE(A1;"aaaa")` attend « yyyy » sur un poste anglais.

## VALIDATION · VALIDATION

**EN.** Paste the formula: Excel rejects it at once if a name or separator is wrong.

**FR.** Collez la formule : Excel la refuse aussitôt si un nom ou un séparateur est faux.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Translating quoted text as well.
- Forgetting that VBA writes English with Formula and the local language with FormulaLocal.

**FR**

- Traduire aussi le texte entre guillemets.
- Oublier que VBA écrit en anglais avec Formula et en langue locale avec FormulaLocal.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| TEXT | TEXTE | Excel 2016 or earlier | Available · Disponible |
| COUNTIF | NB.SI | Excel 2016 or earlier | Available · Disponible |
| YEAR | ANNEE | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** To avoid TEXT(…,"yyyy"), use YEAR(). It works in every language.
>
> **FR.** Pour éviter TEXTE(…;"aaaa"), utilisez ANNEE(). Il fonctionne dans toutes les langues.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-008](../../01-General-AI/prompts/GR-GEN-008.md) · Translate a professional document · Traduire un document professionnel
- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX
- [GR-XPB-025](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-025.md) · Centralise mapping tables · Centraliser des tables de correspondance

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
