# GR-XLS-002 · Cross row and column with INDEX and MATCH

### Croiser ligne et colonne avec INDEX et EQUIV

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-002)

| Field | Value |
|---|---|
| **ID** | GR-XLS-002 |
| **CATEGORY** | Excel · Lookup and references |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Read a value at the intersection of two criteria in every Excel version.

**FR.** Lire une valeur à l'intersection de deux critères, dans toutes les versions d'Excel.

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
Read a value at the intersection of two criteria in every Excel version.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Lookup needed: {{LOOKUP_NEED}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Describe the grid in {{TABLE_STRUCTURE}}: row and column headers.
2. Write the two-MATCH formula for {{LOOKUP_NEED}}.
3. Lock references for copying.
4. Show how to add a third criterion.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formula, reference sketch, three-criteria variant.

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
Lire une valeur à l'intersection de deux critères, dans toutes les versions d'Excel.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Recherche à effectuer : {{LOOKUP_NEED}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Décris la grille de {{TABLE_STRUCTURE}} : en-têtes de ligne et de colonne.
2. Écris la formule à deux EQUIV pour {{LOOKUP_NEED}}.
3. Verrouille les références pour la recopie.
4. Montre comment ajouter un troisième critère.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule, schéma des références, variante à trois critères.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formula, reference sketch, three-criteria variant.

**FR.** Formule, schéma des références, variante à trois critères.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=INDEX($B$2:$M$20,MATCH($P2,$A$2:$A$20,0),MATCH(Q$1,$B$1:$M$1,0))`

**FR.** `=INDEX($B$2:$M$20;EQUIV($P2;$A$2:$A$20;0);EQUIV(Q$1;$B$1:$M$1;0))`

## VALIDATION · VALIDATION

**EN.** Check three cells by hand, including one corner of the grid.

**FR.** Pointez trois cellules à la main, dont un coin de la grille.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Giving INDEX and MATCH ranges of different sizes.
- Forgetting the final 0 in MATCH.

**FR**

- Donner à INDEX et à EQUIV des plages de tailles différentes.
- Oublier le 0 final d'EQUIV.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| INDEX | INDEX | Excel 2016 or earlier | Available · Disponible |
| MATCH | EQUIV | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Name your ranges. A formula you can read is a formula you can check.
>
> **FR.** Nommez vos plages. Une formule qui se lit se vérifie.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-003](GR-XLS-003.md) · Return every match, not just the first · Renvoyer toutes les correspondances, pas seulement la première
- [GR-XLS-019](GR-XLS-019.md) · Detect cross-column inconsistencies · Détecter les incohérences entre colonnes
- [GR-PQ-011](../../05-Power-Query/prompts/GR-PQ-011.md) · Unpivot a cross-tab with two header rows · Dépivoter un tableau croisé à double en-tête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
