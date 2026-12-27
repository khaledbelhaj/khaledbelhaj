# GR-XLS-022 · Match nearly identical names

### Rapprocher des noms presque identiques

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-022)

| Field | Value |
|---|---|
| **ID** | GR-XLS-022 |
| **CATEGORY** | Excel · Data cleaning and control |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Suggest matches between two party lists written differently.

**FR.** Proposer des correspondances entre deux listes de tiers écrites différemment.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LIST_A}}` | List A | Liste A | Customers from the sales system · Clients du logiciel de vente |
| `{{LIST_B}}` | List B | Liste B | Customers from accounting · Clients de la comptabilité |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Suggest matches between two party lists written differently.

# Data supplied
- List A: {{LIST_A}}
- List B: {{LIST_B}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Normalise both lists: case, accents, legal forms, punctuation.
2. Compare identifiers first, then names.
3. Sort into certain, probable, to check, with the reason.
4. Never automatically match two entities in the same city with similar names.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of A, B, level, reason, human decision.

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
Proposer des correspondances entre deux listes de tiers écrites différemment.

# Données fournies
- Liste A : {{LIST_A}}
- Liste B : {{LIST_B}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Normalise les deux listes : casse, accents, formes juridiques, ponctuation.
2. Compare d'abord les identifiants, puis les noms.
3. Classe en certain, probable, à vérifier avec la raison.
4. N'associe jamais automatiquement deux entités d'une même ville au nom voisin.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau A, B, niveau, raison, décision humaine.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of A, B, level, reason, human decision.

**FR.** Tableau A, B, niveau, raison, décision humaine.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "STE ALPHA SARL" and "Alpha": probable. "Alpha North" and "Alpha South": check, surely two entities.

**FR.** « STE ALPHA SARL » et « Alpha » : probable. « Alpha Nord » et « Alpha Sud » : à vérifier, sûrement deux entités.

## VALIDATION · VALIDATION

**EN.** A person approves each "probable".

**FR.** Une personne valide chaque « probable ».

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for a similarity percentage invented by the AI.
- Merging before approval.

**FR**

- Demander un pourcentage de similarité inventé par l'IA.
- Fusionner avant validation.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUBSTITUTE | SUBSTITUE | Excel 2016 or earlier | Available · Disponible |
| UPPER | MAJUSCULE | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** For two parties, compare the masked bank account or tax number, never the name alone.
>
> **FR.** Pour deux tiers, comparez le compte bancaire masqué ou le numéro fiscal, jamais le seul nom.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-012](../../05-Power-Query/prompts/GR-PQ-012.md) · Match two lists with fuzzy matching · Rapprocher deux listes par correspondance approximative
- [GR-XLS-006](GR-XLS-006.md) · Compare two lists and find differences · Comparer deux listes et trouver les différences
- [GR-FIN-005](../../09-Finance-Accounting/prompts/GR-FIN-005.md) · Check matching on customer and supplier accounts · Vérifier le lettrage des comptes de tiers

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
