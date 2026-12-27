# GR-XLS-021 · Convert numbers and dates stored as text

### Convertir des nombres et dates stockés en texte

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-021)

| Field | Value |
|---|---|
| **ID** | GR-XLS-021 |
| **CATEGORY** | Excel · Data cleaning and control |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Make imported columns computable despite different regional formats.

**FR.** Rendre calculables des colonnes importées avec d'autres formats régionaux.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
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
Make imported columns computable despite different regional formats.

# Data supplied
- Sample rows: {{SAMPLE_ROWS}}
- Source locale: {{SOURCE_LOCALE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Recognise the formats in {{SAMPLE_ROWS}}.
2. Write the conversion for {{SOURCE_LOCALE}}: separators, currency, day and month order.
3. Isolate ambiguous values.
4. Check with a sum and minimum and maximum dates.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas per format, ambiguous list, checks.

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
Rendre calculables des colonnes importées avec d'autres formats régionaux.

# Données fournies
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Paramètres régionaux : {{SOURCE_LOCALE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Reconnais les formats présents dans {{SAMPLE_ROWS}}.
2. Écris la conversion adaptée à {{SOURCE_LOCALE}} : séparateurs, devise, ordre jour et mois.
3. Isole les valeurs ambiguës.
4. Vérifie par une somme et une date minimale et maximale.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules par format, liste ambiguë, contrôles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas per format, ambiguous list, checks.

**FR.** Formules par format, liste ambiguë, contrôles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=NUMBERVALUE("12 500,50",","," ")` returns 12500.5 whatever the computer's language.

**FR.** `=VALEURNOMBRE("12 500,50";",";" ")` renvoie 12500,5 quelle que soit la langue du poste.

## VALIDATION · VALIDATION

**EN.** ISNUMBER is true on the whole converted column.

**FR.** ESTNUM vrai sur toute la colonne convertie.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Multiplying by 1 without checking the decimal separator.
- Mixing up 01/02 in US and French formats.

**FR**

- Multiplier par 1 sans vérifier le séparateur décimal.
- Confondre 01/02 en format US et français.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| NUMBERVALUE | VALEURNOMBRE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Left-aligned means text. The eye sees the problem before the formula does.
>
> **FR.** Alignement à gauche : c'est du texte. L'œil voit le problème avant la formule.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-017](GR-XLS-017.md) · Clean a file before analysis · Nettoyer un fichier avant analyse
- [GR-XPB-037](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-037.md) · Align formats between Excel and Power BI · Harmoniser les formats entre Excel et Power BI
- [GR-GEN-008](../../01-General-AI/prompts/GR-GEN-008.md) · Translate a professional document · Traduire un document professionnel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
