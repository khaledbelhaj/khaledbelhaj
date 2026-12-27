# GR-XLS-018 · Find duplicates and decide which to keep

### Repérer les doublons et décider lequel garder

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-018)

| Field | Value |
|---|---|
| **ID** | GR-XLS-018 |
| **CATEGORY** | Excel · Data cleaning and control |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Flag duplicates on a chosen key without deleting anything at first.

**FR.** Marquer les doublons selon une clé choisie, sans rien supprimer d'emblée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{JOIN_KEYS}}` | Matching keys | Clés de rapprochement | Invoice number + date · Numéro de facture + date |
| `{{KEEP_RULE}}` | Keep rule | Règle de conservation | Keep the latest row · Garder la ligne la plus récente |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Flag duplicates on a chosen key without deleting anything at first.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Matching keys: {{JOIN_KEYS}}
- Keep rule: {{KEEP_RULE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Define the key {{JOIN_KEYS}} and its spelling variants.
2. Write the "duplicate rank" column.
3. Apply {{KEEP_RULE}} to choose the row to keep.
4. Size the effect on the total.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, duplicates table, impact in amount.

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
Marquer les doublons selon une clé choisie, sans rien supprimer d'emblée.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Clés de rapprochement : {{JOIN_KEYS}}
- Règle de conservation : {{KEEP_RULE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis la clé {{JOIN_KEYS}} et ses variantes d'écriture.
2. Écris la colonne « rang du doublon ».
3. Applique {{KEEP_RULE}} pour choisir la ligne à garder.
4. Chiffre l'effet sur le total.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, tableau des doublons, impact en montant.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, duplicates table, impact in amount.

**FR.** Formules, tableau des doublons, impact en montant.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=COUNTIFS(A$2:A2,A2)` equals 1 for the first occurrence, 2 for the next. On Sales: 12 rows, 23,015.67.

**FR.** `=NB.SI.ENS(A$2:A2;A2)` vaut 1 pour la première occurrence, 2 pour la suivante. Sur Sales : 12 lignes, 23 015,67.

## VALIDATION · VALIDATION

**EN.** Total without duplicates + duplicate amount = initial total.

**FR.** Total sans doublons + montant des doublons = total initial.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Deduplicating on all columns and missing near-duplicates.
- Deleting two genuine identical orders.

**FR**

- Dédoublonner sur toutes les colonnes et manquer les quasi-doublons.
- Supprimer deux vraies commandes identiques.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| COUNTIFS | NB.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "Remove duplicates" explains nothing. Flag, size, then delete.
>
> **FR.** « Supprimer les doublons » n'explique rien. Marquez, chiffrez, puis supprimez.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-002](../../07-SQL/prompts/GR-SQL-002.md) · Deduplicate a table with a clear rule · Dédoublonner une table avec une règle claire
- [GR-GOV-005](../../21-AI-Governance/prompts/GR-GOV-005.md) · Keep a register of AI uses · Tenir un registre des usages d'IA
- [GR-DAX-020](../../06-DAX/prompts/GR-DAX-020.md) · Choose between measure, calculated column and Power Query · Choisir entre mesure, colonne calculée et Power Query

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
