# GR-XLS-004 · Look up in a band table

### Chercher dans une grille de tranches

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-004)

| Field | Value |
|---|---|
| **ID** | GR-XLS-004 |
| **CATEGORY** | Excel · Lookup and references |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Assign a discount, tax or class from editable thresholds.

**FR.** Affecter une remise, une taxe ou une classe selon des seuils modifiables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{THRESHOLD_TABLE}}` | Threshold table | Table des seuils | Green ≥ 95%, amber ≥ 90%, red below · Vert ≥ 95 %, orange ≥ 90 %, rouge en dessous |
| `{{BOUNDARY_RULE}}` | Boundary rule | Règle aux bornes | The upper bound belongs to the next band · La borne haute appartient à la tranche suivante |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Assign a discount, tax or class from editable thresholds.

# Data supplied
- Threshold table: {{THRESHOLD_TABLE}}
- Boundary rule: {{BOUNDARY_RULE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check that {{THRESHOLD_TABLE}} is sorted, without gaps or overlaps.
2. Write the approximate-match formula.
3. Apply {{BOUNDARY_RULE}} to values equal to the threshold.
4. Test just below, at and just above.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Corrected table, formula, nine tests.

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
Affecter une remise, une taxe ou une classe selon des seuils modifiables.

# Données fournies
- Table des seuils : {{THRESHOLD_TABLE}}
- Règle aux bornes : {{BOUNDARY_RULE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie que {{THRESHOLD_TABLE}} est triée, sans trou ni chevauchement.
2. Écris la formule de correspondance approchée.
3. Applique {{BOUNDARY_RULE}} aux valeurs égales au seuil.
4. Teste juste en dessous, au seuil et juste au-dessus.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table corrigée, formule, neuf tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Corrected table, formula, nine tests.

**FR.** Table corrigée, formule, neuf tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=LOOKUP(B2,{0;1000;5000},{0;0.03;0.05})`: 999 gives 0%, 1,000 gives 3%.

**FR.** `=RECHERCHE(B2;{0;1000;5000};{0;0,03;0,05})` : 999 donne 0 %, 1 000 donne 3 %.

## VALIDATION · VALIDATION

**EN.** The three values around each threshold are right.

**FR.** Les trois valeurs autour de chaque seuil sont justes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Nesting ten IFs.
- Leaving the table unsorted.

**FR**

- Emboîter dix SI.
- Laisser la grille non triée.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| LOOKUP | RECHERCHE | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Take thresholds out of the formula. Whoever sets the rate should not have to read code.
>
> **FR.** Sortez les seuils de la formule. Celui qui décide du taux ne doit pas avoir à lire du code.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-003](GR-XLS-003.md) · Return every match, not just the first · Renvoyer toutes les correspondances, pas seulement la première
- [GR-XLS-028](GR-XLS-028.md) · Group dates and amounts into bands · Grouper des dates et des montants en tranches
- [GR-DAX-011](../../06-DAX/prompts/GR-DAX-011.md) · Segment into ABC classes with adjustable thresholds · Segmenter en classes ABC avec des seuils réglables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
