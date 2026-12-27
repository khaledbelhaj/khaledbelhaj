# GR-XLS-049 · Track stock and reorder points

### Suivre un stock et ses seuils de commande

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-049)

| Field | Value |
|---|---|
| **ID** | GR-XLS-049 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Procurement, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Compute stock on hand, cover and items to order.

**FR.** Calculer le stock à date, la couverture et les articles à commander.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{REORDER_RULES}}` | Reorder rules | Règles de réapprovisionnement | Order below 78, in lots of 50 · Commander sous 78, par lot de 50 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compute stock on hand, cover and items to order.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Reorder rules: {{REORDER_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Compute stock: opening + receipts - issues.
2. Write average use, cover and status from {{REORDER_RULES}}.
3. Flag negative stock and different units.
4. Suggest the order list.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, status table, order list, anomalies.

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
Calculer le stock à date, la couverture et les articles à commander.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles de réapprovisionnement : {{REORDER_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Calcule le stock : ouverture + entrées - sorties.
2. Écris consommation moyenne, couverture et statut selon {{REORDER_RULES}}.
3. Signale stocks négatifs et unités différentes.
4. Propose la liste de commande.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, tableau d'état, liste à commander, anomalies.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, status table, order list, anomalies.

**FR.** Formules, tableau d'état, liste à commander, anomalies.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Reorder point = daily use × lead time + safety: 12 × 10 + 40 = 160.

**FR.** Point de commande = consommation quotidienne × délai + sécurité : 12 × 10 + 40 = 160.

## VALIDATION · VALIDATION

**EN.** Physically count three items.

**FR.** Comptez physiquement trois articles.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Ordering an item with negative stock without correcting it.
- Using the annual average for a seasonal item.

**FR**

- Commander un article dont le stock est négatif sans corriger.
- Prendre la moyenne annuelle pour un article saisonnier.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| MAX | MAX | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the 20 items that stop production, not the most expensive.
>
> **FR.** Commencez par les 20 articles qui bloquent la production, pas par les plus chers.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-015](../../06-DAX/prompts/GR-DAX-015.md) · Detect stock-outs in DAX · Détecter les ruptures de stock en DAX
- [GR-SCM-005](../../14-Supply-Chain/prompts/GR-SCM-005.md) · Check stock movements · Contrôler les mouvements de stock
- [GR-XPB-040](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-040.md) · Migrate a stock tracker to Power BI · Migrer un suivi de stock vers Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
