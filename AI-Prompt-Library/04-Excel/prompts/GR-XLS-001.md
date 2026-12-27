# GR-XLS-001 · Write a robust XLOOKUP

### Écrire une RECHERCHEX robuste

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-001)

| Field | Value |
|---|---|
| **ID** | GR-XLS-001 |
| **CATEGORY** | Excel · Lookup and references |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Find a value in another table with a clear message when the key is missing.

**FR.** Retrouver une valeur dans une autre table, avec un message clair quand la clé manque.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{LOOKUP_NEED}}` | Lookup needed | Recherche à effectuer | Price by item code and date · Prix selon le code article et la date |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find a value in another table with a clear message when the key is missing.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Lookup needed: {{LOOKUP_NEED}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Identify the key, the return column and possible duplicates in {{TABLE_STRUCTURE}}.
2. Write the formula for {{LOOKUP_NEED}} using the "if not found" argument.
3. Explain each argument in one line.
4. Add the test counting missing keys.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formula, explanation, Excel 2016 alternative, test.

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
Retrouver une valeur dans une autre table, avec un message clair quand la clé manque.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Recherche à effectuer : {{LOOKUP_NEED}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Identifie dans {{TABLE_STRUCTURE}} la clé, la colonne de retour et les doublons possibles.
2. Écris la formule pour {{LOOKUP_NEED}} avec l'argument « si non trouvé ».
3. Explique chaque argument en une ligne.
4. Ajoute le test qui compte les clés introuvables.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule, explication, alternative Excel 2016, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formula, explanation, Excel 2016 alternative, test.

**FR.** Formule, explication, alternative Excel 2016, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=XLOOKUP(D2,Products[product_id],Products[unit_cost],"Unknown code",0)`

**FR.** `=RECHERCHEX(D2;Products[product_id];Products[unit_cost];"Code inconnu";0)`

## VALIDATION · VALIDATION

**EN.** Try an existing key, a false key and a key with a trailing space.

**FR.** Essayez une clé existante, une clé fausse et une clé avec une espace finale.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Replacing "not found" with 0.
- Ignoring that only the first match is returned.

**FR**

- Remplacer « introuvable » par 0.
- Ignorer que seule la première correspondance est renvoyée.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| XLOOKUP | RECHERCHEX | Excel 2021, Microsoft 365 | INDEX and MATCH · INDEX et EQUIV |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Count the "Unknown code" results before using the output. That is your confidence rate.
>
> **FR.** Comptez les « Code inconnu » avant d'exploiter le résultat. C'est votre taux de confiance.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-003](GR-XLS-003.md) · Return every match, not just the first · Renvoyer toutes les correspondances, pas seulement la première
- [GR-XLS-018](GR-XLS-018.md) · Find duplicates and decide which to keep · Repérer les doublons et décider lequel garder
- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
