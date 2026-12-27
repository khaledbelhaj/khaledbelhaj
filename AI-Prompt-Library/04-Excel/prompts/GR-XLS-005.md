# GR-XLS-005 · Replace nested IFs

### Remplacer des SI imbriqués

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-005)

| Field | Value |
|---|---|
| **ID** | GR-XLS-005 |
| **CATEGORY** | Excel · Lookup and references |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Make a multi-level conditional formula readable.

**FR.** Rendre lisible une formule conditionnelle à plusieurs niveaux.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULA}}` | Excel formula | Formule Excel | =SUMIFS(D:D,B:B,"South") · =SUMIFS(D:D,B:B,"Sud") |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make a multi-level conditional formula readable.

# Data supplied
- Excel formula: {{EXCEL_FORMULA}}
- Business rules: {{BUSINESS_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Translate {{EXCEL_FORMULA}} into written rules and compare with {{BUSINESS_RULES}}.
2. Spot cases never reached or forgotten.
3. Suggest IFS, SWITCH or a table.
4. Provide the test table.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Plain rules, anomalies, new formula, tests.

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
Rendre lisible une formule conditionnelle à plusieurs niveaux.

# Données fournies
- Formule Excel : {{EXCEL_FORMULA}}
- Règles métier : {{BUSINESS_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis {{EXCEL_FORMULA}} en règles écrites et compare-les à {{BUSINESS_RULES}}.
2. Repère les cas jamais atteints ou oubliés.
3. Propose SI.CONDITIONS, SI.MULTIPLE ou une table.
4. Fournis la table de tests.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Règles en clair, anomalies, nouvelle formule, tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Plain rules, anomalies, new formula, tests.

**FR.** Règles en clair, anomalies, nouvelle formule, tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=IFS(A2>=90,"A",A2>=70,"B",TRUE,"C")`

**FR.** `=SI.CONDITIONS(A2>=90;"A";A2>=70;"B";VRAI;"C")`

## VALIDATION · VALIDATION

**EN.** Old and new formulas give the same result on 50 rows.

**FR.** Ancienne et nouvelle formule donnent le même résultat sur 50 lignes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting the default case.
- Testing conditions from widest to narrowest.

**FR**

- Oublier le cas par défaut.
- Tester les conditions du plus large au plus étroit.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| IFS | SI.CONDITIONS | Excel 2019, Microsoft 365 | Nested IF or a lookup table · SI imbriqués ou table de correspondance |
| SWITCH | SI.MULTIPLE | Excel 2019, Microsoft 365 | INDEX and MATCH on a small table · INDEX et EQUIV sur une petite table |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Beyond four conditions, use a table. Anyone will be able to correct it.
>
> **FR.** Au-delà de quatre conditions, faites une table. Tout le monde pourra la corriger.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-021](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-021.md) · Replace complex conditional formatting · Remplacer une mise en forme conditionnelle complexe
- [GR-XLS-082](GR-XLS-082.md) · Choose helpful conditional formatting · Choisir une mise en forme conditionnelle qui aide
- [GR-PQ-004](../../05-Power-Query/prompts/GR-PQ-004.md) · Flatten nested JSON into tables · Déplier un fichier JSON imbriqué en tables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
