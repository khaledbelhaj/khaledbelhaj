# GR-SCM-003 · Analyse stock-outs

### Analyser les ruptures de stock

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-003)

| Field | Value |
|---|---|
| **ID** | GR-SCM-003 |
| **CATEGORY** | Supply Chain · Inventory |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Measure stock-outs, their cause and plausible loss.

**FR.** Mesurer les ruptures, leur cause et la perte plausible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{ITEM_LIST}}` | Item list | Liste des articles | item;family;cost;lead time · article;famille;coût;délai |
| `{{LEAD_TIME_DATA}}` | Lead time data | Délais d'approvisionnement | 30 days, standard deviation 9 · 30 jours, écart type de 9 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure stock-outs, their cause and plausible loss.

# Data supplied
- Stock movements: {{STOCK_MOVEMENTS}}
- Item list: {{ITEM_LIST}}
- Lead time data: {{LEAD_TIME_DATA}}

# Method
1. Rebuild stock day by day.
2. Measure stock-out length and frequency.
3. Assign the cause: late order, delay, peak, entry error.
4. Suggest a fix per cause.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Stock-out table, causes, fixes, data errors.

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
Mesurer les ruptures, leur cause et la perte plausible.

# Données fournies
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Liste des articles : {{ITEM_LIST}}
- Délais d'approvisionnement : {{LEAD_TIME_DATA}}

# Méthode
1. Reconstitue le stock jour par jour.
2. Mesure durée et fréquence des ruptures.
3. Attribue la cause : commande tardive, retard, pic, erreur de saisie.
4. Propose le correctif par cause.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des ruptures, causes, correctifs, erreurs de données.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Stock-out table, causes, fixes, data errors.

**FR.** Table des ruptures, causes, correctifs, erreurs de données.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 30 items had at least one day at zero. I097: 87 days. I063: negative, so a data error first.

**FR.** 30 articles ont connu au moins un jour à zéro. I097 : 87 jours. I063 : négatif, donc erreur de données d'abord.

## VALIDATION · VALIDATION

**EN.** An item at zero and never requested is not a stock-out.

**FR.** Un article à zéro et jamais demandé n'est pas une rupture.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Measuring stock-outs at month-end only.
- Estimating a lost sale without caution.

**FR**

- Mesurer la rupture en fin de mois seulement.
- Estimer une perte de vente sans prudence.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look at negative stocks first. They reveal entry errors.
>
> **FR.** Regardez d'abord les stocks négatifs. Ils révèlent les erreurs de saisie.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-015](../../06-DAX/prompts/GR-DAX-015.md) · Detect stock-outs in DAX · Détecter les ruptures de stock en DAX
- [GR-XPB-040](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-040.md) · Migrate a stock tracker to Power BI · Migrer un suivi de stock vers Power BI
- [GR-XLS-049](../../04-Excel/prompts/GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
