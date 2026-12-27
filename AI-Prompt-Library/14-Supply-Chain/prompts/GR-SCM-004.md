# GR-SCM-004 · Identify and handle dead stock

### Identifier et traiter les stocks dormants

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-004)

| Field | Value |
|---|---|
| **ID** | GR-SCM-004 |
| **CATEGORY** | Supply Chain · Inventory |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find stock without movement and choose an action.

**FR.** Trouver les stocks sans mouvement et choisir une action.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{ITEM_LIST}}` | Item list | Liste des articles | item;family;cost;lead time · article;famille;coût;délai |
| `{{INACTIVITY_RULE}}` | Inactivity rule | Règle d'inactivité | No movement for 180 days · Aucun mouvement depuis 180 jours |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find stock without movement and choose an action.

# Data supplied
- Stock movements: {{STOCK_MOVEMENTS}}
- Item list: {{ITEM_LIST}}
- Inactivity rule: {{INACTIVITY_RULE}}

# Method
1. Spot items with no issue within {{INACTIVITY_RULE}}.
2. Quantify value and space.
3. Look for the reason: end of life, error, intended safety.
4. Suggest: use, sell, return, write down, keep.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of item, value, reason, action, decision-maker.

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
Trouver les stocks sans mouvement et choisir une action.

# Données fournies
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Liste des articles : {{ITEM_LIST}}
- Règle d'inactivité : {{INACTIVITY_RULE}}

# Méthode
1. Repère les articles sans sortie depuis {{INACTIVITY_RULE}}.
2. Chiffre la valeur et l'espace.
3. Cherche la raison : fin de vie, erreur, sécurité voulue.
4. Propose : utiliser, vendre, retourner, déprécier, garder.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table article, valeur, raison, action, décideur.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of item, value, reason, action, decision-maker.

**FR.** Table article, valeur, raison, action, décideur.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** I021, I047 and I088: no movement in 2025. Safety spare or oversight?

**FR.** I021, I047 et I088 : aucun mouvement en 2025. Pièce de sécurité ou oubli ?

## VALIDATION · VALIDATION

**EN.** Total value is reconciled with book inventory.

**FR.** La valeur totale est rapprochée du stock comptable.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Scrapping a critical spare part.
- Waiting for the annual count.

**FR**

- Jeter une pièce de rechange critique.
- Attendre l'inventaire annuel.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask the storekeeper before the computer. They know why the item is there.
>
> **FR.** Demandez au magasinier avant l'ordinateur. Il sait pourquoi l'article est là.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-005](GR-SCM-005.md) · Check stock movements · Contrôler les mouvements de stock
- [GR-XPB-040](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-040.md) · Migrate a stock tracker to Power BI · Migrer un suivi de stock vers Power BI
- [GR-XLS-049](../../04-Excel/prompts/GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
