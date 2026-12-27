# GR-XLS-037 · Allocate shared costs

### Répartir des charges communes

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-037)

| Field | Value |
|---|---|
| **ID** | GR-XLS-037 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Distribute costs between departments with a transparent key and an exact total.

**FR.** Distribuer des frais entre services avec une clé transparente et un total exact.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SHARED_COSTS}}` | Shared costs | Coûts partagés | IT 372,000 · Informatique 372 000 |
| `{{ALLOCATION_KEYS}}` | Allocation keys | Clés de répartition | Headcount, floor area, workstations · Effectif, surface, nombre de postes |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Distribute costs between departments with a transparent key and an exact total.

# Data supplied
- Shared costs: {{SHARED_COSTS}}
- Allocation keys: {{ALLOCATION_KEYS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Match each item in {{SHARED_COSTS}} with one of {{ALLOCATION_KEYS}} and justify.
2. Write the allocation formula.
3. Handle rounding to land on the total.
4. Show the effect of another key on each department.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Allocation matrix, formula, comparison of two keys.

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
Distribuer des frais entre services avec une clé transparente et un total exact.

# Données fournies
- Coûts partagés : {{SHARED_COSTS}}
- Clés de répartition : {{ALLOCATION_KEYS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Associe chaque charge de {{SHARED_COSTS}} à une clé de {{ALLOCATION_KEYS}} et justifie.
2. Écris la formule de répartition.
3. Traite les arrondis pour retomber sur le total.
4. Montre l'effet d'une autre clé sur chaque service.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Matrice de répartition, formule, comparaison de deux clés.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Allocation matrix, formula, comparison of two keys.

**FR.** Matrice de répartition, formule, comparaison de deux clés.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Rent 50,400: by floor area, Production bears 60%; by headcount, 45%. The 7,560 gap must be owned.

**FR.** Loyer 50 400 : au m², Production porte 60 % ; à l'effectif, 45 %. L'écart, 7 560, doit être assumé.

## VALIDATION · VALIDATION

**EN.** Allocated sum = original cost, to the cent.

**FR.** Somme répartie = charge d'origine, au centime.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Changing the key mid-year.
- Allocating what a department cannot influence, then blaming it.

**FR**

- Changer de clé en cours d'année.
- Répartir ce que le service ne peut pas influencer, puis le lui reprocher.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| ROUND | ARRONDI | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Before allocating, ask which decision it will change. If none, leave it at head office.
>
> **FR.** Avant de répartir, demandez quelle décision cela changera. Si aucune, laissez au siège.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-007](../../10-Management-Control/prompts/GR-CTL-007.md) · Analyse profitability by product · Analyser la rentabilité par produit
- [GR-SCM-007](../../14-Supply-Chain/prompts/GR-SCM-007.md) · Compare carrier performance · Comparer la performance des transporteurs
- [GR-PBI-007](../../03-Power-BI/prompts/GR-PBI-007.md) · Create dimensions shared across reports · Créer des dimensions communes à plusieurs rapports

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
