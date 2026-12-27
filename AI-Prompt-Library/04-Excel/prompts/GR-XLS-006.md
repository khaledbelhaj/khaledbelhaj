# GR-XLS-006 · Compare two lists and find differences

### Comparer deux listes et trouver les différences

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-006)

| Field | Value |
|---|---|
| **ID** | GR-XLS-006 |
| **CATEGORY** | Excel · Lookup and references |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Know what is only in A, only in B, or in both with different values.

**FR.** Savoir ce qui est seulement dans A, seulement dans B, ou dans les deux avec des valeurs différentes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LIST_A}}` | List A | Liste A | Customers from the sales system · Clients du logiciel de vente |
| `{{LIST_B}}` | List B | Liste B | Customers from accounting · Clients de la comptabilité |
| `{{JOIN_KEYS}}` | Matching keys | Clés de rapprochement | Invoice number + date · Numéro de facture + date |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know what is only in A, only in B, or in both with different values.

# Data supplied
- List A: {{LIST_A}}
- List B: {{LIST_B}}
- Matching keys: {{JOIN_KEYS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Normalise {{JOIN_KEYS}}: spaces, case, type.
2. Write formulas for missing in B, missing in A and different values.
3. Total the three categories.
4. Check that everything is classified once.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three lists, summary table, formulas.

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
Savoir ce qui est seulement dans A, seulement dans B, ou dans les deux avec des valeurs différentes.

# Données fournies
- Liste A : {{LIST_A}}
- Liste B : {{LIST_B}}
- Clés de rapprochement : {{JOIN_KEYS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Normalise les clés {{JOIN_KEYS}} : espaces, casse, type.
2. Écris les formules pour absents de B, absents de A et valeurs différentes.
3. Totalise les trois catégories.
4. Vérifie que tout est classé une seule fois.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois listes, tableau de synthèse, formules.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three lists, summary table, formulas.

**FR.** Trois listes, tableau de synthèse, formules.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=FILTER(A2:A500,COUNTIF(B2:B500,A2:A500)=0,"No difference")`

**FR.** `=FILTRE(A2:A500;NB.SI(B2:B500;A2:A500)=0;"Aucun écart")`

## VALIDATION · VALIDATION

**EN.** Items in A = common + missing from B.

**FR.** Présents dans A = communs + absents de B.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing text "00123" with number 123.
- Using conditional formatting as proof.

**FR**

- Comparer du texte « 00123 » avec le nombre 123.
- Utiliser une mise en forme conditionnelle comme preuve.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| FILTER | FILTRE | Excel 2021, Microsoft 365 | Advanced Filter, or INDEX with AGGREGATE filled down · Filtre avancé, ou INDEX avec AGREGAT recopié vers le bas |
| COUNTIF | NB.SI | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** COUNTIF treats "00123" and 123 alike; MATCH does not. Choose knowingly.
>
> **FR.** NB.SI confond « 00123 » et 123 ; EQUIV non. Choisissez en connaissance de cause.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-010](../../07-SQL/prompts/GR-SQL-010.md) · Find missing records between two tables · Trouver les enregistrements manquants entre deux tables
- [GR-PQ-012](../../05-Power-Query/prompts/GR-PQ-012.md) · Match two lists with fuzzy matching · Rapprocher deux listes par correspondance approximative
- [GR-PQ-017](../../05-Power-Query/prompts/GR-PQ-017.md) · Merge queries without multiplying rows · Fusionner des requêtes sans multiplier les lignes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
