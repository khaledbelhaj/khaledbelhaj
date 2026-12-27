# GR-XLS-044 · Consolidate budgets from several departments

### Consolider les budgets de plusieurs services

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-044)

| Field | Value |
|---|---|
| **ID** | GR-XLS-044 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Bring budget files together in one controlled table.

**FR.** Réunir des fichiers de budget en un tableau unique et contrôlé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FILE_VARIATIONS}}` | File variations | Variantes de fichiers | Two branches add a "Note" column · Deux agences ajoutent une colonne « Note » |
| `{{TARGET_SCHEMA}}` | Target schema | Schéma cible | Date, Customer, Amount · Date, Client, Montant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Bring budget files together in one controlled table.

# Data supplied
- File variations: {{FILE_VARIATIONS}}
- Target schema: {{TARGET_SCHEMA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Define the single input template from {{TARGET_SCHEMA}}.
2. Handle {{FILE_VARIATIONS}}: added rows, units, periods.
3. Choose Power Query or formulas and justify.
4. Create the reception board: received, checked, approved.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Template, method, checks, tracking board.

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
Réunir des fichiers de budget en un tableau unique et contrôlé.

# Données fournies
- Variantes de fichiers : {{FILE_VARIATIONS}}
- Schéma cible : {{TARGET_SCHEMA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis le modèle de saisie unique selon {{TARGET_SCHEMA}}.
2. Traite {{FILE_VARIATIONS}} : lignes ajoutées, unités, périodes.
3. Choisis Power Query ou formules et justifie.
4. Crée le tableau de réception : reçu, contrôlé, validé.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Modèle, méthode, contrôles, tableau de suivi.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Template, method, checks, tracking board.

**FR.** Modèle, méthode, contrôles, tableau de suivi.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** IT entered thousands: total 1,200 instead of 1,200,000. Check: compare with last year, alert beyond ±50%.

**FR.** Le service IT a saisi en milliers : total 1 200 au lieu de 1 200 000. Contrôle : comparer à l'an passé, alerte au-delà de ±50 %.

## VALIDATION · VALIDATION

**EN.** Sum of files = consolidated total, department by department.

**FR.** Somme des fichiers = total consolidé, service par service.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Accepting columns added by one department.
- Consolidating by copy and paste.

**FR**

- Accepter des colonnes ajoutées par un service.
- Consolider par copier-coller.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Lock the template, not the people. Leave a free "comment" column.
>
> **FR.** Verrouillez le modèle, pas les personnes. Laissez une colonne « commentaire » libre.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-038](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-038.md) · Consolidate Excel budgets into a model · Consolider des budgets saisis dans Excel vers un modèle
- [GR-PQ-002](../../05-Power-Query/prompts/GR-PQ-002.md) · Consolidate a folder of inconsistent Excel files · Consolider un dossier de fichiers Excel hétérogènes
- [GR-XPB-009](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
