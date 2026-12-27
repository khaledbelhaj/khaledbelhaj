# GR-SCM-005 · Check stock movements

### Contrôler les mouvements de stock

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-005)

| Field | Value |
|---|---|
| **ID** | GR-SCM-005 |
| **CATEGORY** | Supply Chain · Inventory |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Spot mixed units, impossible quantities and negative stock.

**FR.** Repérer unités mélangées, quantités impossibles et stocks négatifs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{ITEM_LIST}}` | Item list | Liste des articles | item;family;cost;lead time · article;famille;coût;délai |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot mixed units, impossible quantities and negative stock.

# Data supplied
- Stock movements: {{STOCK_MOVEMENTS}}
- Item list: {{ITEM_LIST}}

# Method
1. Compare movement unit with item unit.
2. Look for quantities far above the usual.
3. Recompute stock and find the first negative date.
4. Suggest correction and document to find.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ranked anomalies, first negative date, corrections to approve.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable logistique qui vérifie les données avant les formules.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Repérer unités mélangées, quantités impossibles et stocks négatifs.

# Données fournies
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Liste des articles : {{ITEM_LIST}}

# Méthode
1. Compare l'unité du mouvement à celle de l'article.
2. Cherche quantités très supérieures à l'habitude.
3. Recalcule le stock et trouve la première date négative.
4. Propose correction et pièce à retrouver.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Anomalies classées, première date négative, corrections à valider.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ranked anomalies, first negative date, corrections to approve.

**FR.** Anomalies classées, première date négative, corrections à valider.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** I012 and I035: receipts of 12 August in BOX while the item is managed in PCS.

**FR.** I012 et I035 : réceptions du 12 août en BOX alors que l'article est géré en PCS.

## VALIDATION · VALIDATION

**EN.** Opening stock + receipts − issues = closing stock.

**FR.** Stock initial + entrées − sorties = stock final.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Correcting stock without fixing the cause.
- Converting a box without knowing its content.

**FR**

- Corriger le stock sans corriger la cause.
- Convertir une boîte sans connaître sa contenance.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look for the first negative date, not the last. The error is just before.
>
> **FR.** Cherchez la première date négative, pas la dernière. L'erreur est juste avant.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-040](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-040.md) · Migrate a stock tracker to Power BI · Migrer un suivi de stock vers Power BI
- [GR-DAX-015](../../06-DAX/prompts/GR-DAX-015.md) · Detect stock-outs in DAX · Détecter les ruptures de stock en DAX
- [GR-XLS-049](../../04-Excel/prompts/GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
