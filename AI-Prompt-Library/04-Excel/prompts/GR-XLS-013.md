# GR-XLS-013 · Split and rebuild text

### Découper et recomposer du texte

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-013)

| Field | Value |
|---|---|
| **ID** | GR-XLS-013 |
| **CATEGORY** | Excel · Dynamic calculations |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Extract part of a code, name or address without retyping.

**FR.** Extraire une partie d'un code, d'un nom ou d'une adresse sans ressaisie.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{EXTRACTION_RULE}}` | Extraction rule | Règle d'extraction | Code between the first and second dash · Code entre le premier et le second tiret |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Extract part of a code, name or address without retyping.

# Data supplied
- Sample rows: {{SAMPLE_ROWS}}
- Extraction rule: {{EXTRACTION_RULE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Find the separator and exceptions in {{SAMPLE_ROWS}}.
2. Write the formula for {{EXTRACTION_RULE}}.
3. Suggest Flash Fill or Power Query if simpler.
4. Test cases without a separator.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formula, 2016 alternative, five-test table.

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
Extraire une partie d'un code, d'un nom ou d'une adresse sans ressaisie.

# Données fournies
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Règle d'extraction : {{EXTRACTION_RULE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Repère le séparateur et les exceptions dans {{SAMPLE_ROWS}}.
2. Écris la formule pour {{EXTRACTION_RULE}}.
3. Propose Remplissage instantané ou Power Query si c'est plus simple.
4. Teste les cas sans séparateur.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule, alternative 2016, tableau de cinq tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formula, 2016 alternative, five-test table.

**FR.** Formule, alternative 2016, tableau de cinq tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=TEXTAFTER("FF-S08-2291","-",-1)` returns 2291. In 2016: `=RIGHT(A2,4)` if the length is fixed.

**FR.** `=TEXTE.APRES("FF-S08-2291";"-";-1)` renvoie 2291. En 2016 : `=DROITE(A2;4)` si la longueur est fixe.

## VALIDATION · VALIDATION

**EN.** Filter empty or error results.

**FR.** Filtrez les résultats vides ou en erreur.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Assuming a fixed length.
- Forgetting that the result is text.

**FR**

- Supposer une longueur fixe.
- Oublier que le résultat est du texte.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| TEXTAFTER | TEXTE.APRES | Excel 2024, Microsoft 365 | MID with SEARCH and LEN · STXT avec CHERCHE et NBCAR |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep the original column. You always split once too often.
>
> **FR.** Gardez la colonne d'origine. On découpe toujours une fois de trop.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-003](GR-XLS-003.md) · Return every match, not just the first · Renvoyer toutes les correspondances, pas seulement la première
- [GR-XLS-001](GR-XLS-001.md) · Write a robust XLOOKUP · Écrire une RECHERCHEX robuste
- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
