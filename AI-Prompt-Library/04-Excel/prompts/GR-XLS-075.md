# GR-XLS-075 · Compare two versions of a file

### Comparer deux versions d'un fichier

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-075)

| Field | Value |
|---|---|
| **ID** | GR-XLS-075 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Know exactly what changed between two versions.

**FR.** Savoir exactement ce qui a changé entre deux envois.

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
Know exactly what changed between two versions.

# Data supplied
- List A: {{LIST_A}}
- List B: {{LIST_B}}
- Matching keys: {{JOIN_KEYS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Align versions on {{JOIN_KEYS}}.
2. Sort: added row, deleted row, changed value, formula replaced by a value.
3. Size the effect on the total.
4. Prepare the question for the author.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Change table, effect, formulas used.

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
Savoir exactement ce qui a changé entre deux envois.

# Données fournies
- Liste A : {{LIST_A}}
- Liste B : {{LIST_B}}
- Clés de rapprochement : {{JOIN_KEYS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Aligne les versions sur {{JOIN_KEYS}}.
2. Classe : ligne ajoutée, supprimée, valeur modifiée, formule remplacée par une valeur.
3. Chiffre l'effet sur le total.
4. Prépare la question à l'auteur.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des changements, effet, formules utilisées.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Change table, effect, formulas used.

**FR.** Tableau des changements, effet, formules utilisées.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Total unchanged, but two rows changed by +500 and -500. Needs explaining.

**FR.** Total inchangé, mais deux lignes modifiées de +500 et -500. À expliquer.

## VALIDATION · VALIDATION

**EN.** Changes add up to the gap between totals.

**FR.** La somme des changements égale l'écart des totaux.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing cell by cell after a different sort.
- Feeling safe because the total is identical.

**FR**

- Comparer cellule par cellule après un tri différent.
- Se rassurer parce que le total est identique.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| XLOOKUP | RECHERCHEX | Excel 2021, Microsoft 365 | INDEX and MATCH · INDEX et EQUIV |
| ISFORMULA | ESTFORMULE | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An unchanged total does not prove an unchanged file.
>
> **FR.** Un total inchangé ne prouve pas un fichier inchangé.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-026](../../03-Power-BI/prompts/GR-PBI-026.md) · Compare two versions of a model · Comparer deux versions d'un modèle
- [GR-XLS-006](GR-XLS-006.md) · Compare two lists and find differences · Comparer deux listes et trouver les différences
- [GR-GEN-002](../../01-General-AI/prompts/GR-GEN-002.md) · Compare two contracts clause by clause · Comparer deux contrats clause par clause

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
