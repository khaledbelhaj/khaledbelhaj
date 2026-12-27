# GR-XLS-065 · Join two tables without VLOOKUP

### Fusionner deux tableaux sans RECHERCHEV

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-065)

| Field | Value |
|---|---|
| **ID** | GR-XLS-065 |
| **CATEGORY** | Excel · Power Query in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Enrich one table with another, even a large one, using a merge.

**FR.** Enrichir une table avec une autre, même volumineuse, par une fusion.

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
Enrich one table with another, even a large one, using a merge.

# Data supplied
- List A: {{LIST_A}}
- List B: {{LIST_B}}
- Matching keys: {{JOIN_KEYS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Choose the join type and explain it with three rows.
2. Check the uniqueness of {{JOIN_KEYS}}.
3. Give the interface steps.
4. Compare with the same result by VLOOKUP: speed, size, upkeep.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Choice, steps, row-count check, comparison.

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
Enrichir une table avec une autre, même volumineuse, par une fusion.

# Données fournies
- Liste A : {{LIST_A}}
- Liste B : {{LIST_B}}
- Clés de rapprochement : {{JOIN_KEYS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Choisis le type de jointure et explique-le avec trois lignes.
2. Vérifie l'unicité de {{JOIN_KEYS}}.
3. Donne les étapes dans l'interface.
4. Compare au même résultat par RECHERCHEV : vitesse, taille, entretien.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Choix, étapes, contrôle du nombre de lignes, comparaison.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Choice, steps, row-count check, comparison.

**FR.** Choix, étapes, contrôle du nombre de lignes, comparaison.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 60,000 VLOOKUPs slow down every entry. A merge only computes on refresh.

**FR.** 60 000 RECHERCHEV ralentissent chaque saisie. La fusion ne calcule qu'à l'actualisation.

## VALIDATION · VALIDATION

**EN.** Same row count before and after.

**FR.** Même nombre de lignes avant et après.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Merging text with numbers.
- Expanding every column of the second table.

**FR**

- Fusionner texte et nombre.
- Développer toutes les colonnes de la seconde table.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| VLOOKUP | RECHERCHEV | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Beyond 5,000 lookups, move to a merge.
>
> **FR.** Au-delà de 5 000 recherches, passez à la fusion.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-017](../../05-Power-Query/prompts/GR-PQ-017.md) · Merge queries without multiplying rows · Fusionner des requêtes sans multiplier les lignes
- [GR-SQL-010](../../07-SQL/prompts/GR-SQL-010.md) · Find missing records between two tables · Trouver les enregistrements manquants entre deux tables
- [GR-SQL-006](../../07-SQL/prompts/GR-SQL-006.md) · Explain a complex SQL query · Expliquer une requête SQL complexe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
