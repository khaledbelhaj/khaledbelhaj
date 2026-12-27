# GR-SCM-010 · Balance supply and demand monthly

### Équilibrer offre et demande chaque mois

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-010)

| Field | Value |
|---|---|
| **ID** | GR-SCM-010 |
| **CATEGORY** | Supply Chain · Logistics and organisation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Prepare a monthly meeting deciding between sales, stock and capacity.

**FR.** Préparer une réunion mensuelle qui tranche entre ventes, stock et capacité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FORECAST_VALUES}}` | Forecast values | Valeurs prévues | April 5,200, May 4,900 · Avril 5 200, mai 4 900 |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{RESOURCE_LIMITS}}` | Resource limits | Limites de ressources | 4,600 units a month, 2 teams · 4 600 unités par mois, 2 équipes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prepare a monthly meeting deciding between sales, stock and capacity.

# Data supplied
- Forecast values: {{FORECAST_VALUES}}
- Stock movements: {{STOCK_MOVEMENTS}}
- Resource limits: {{RESOURCE_LIMITS}}

# Method
1. Compare forecast, available stock and capacity.
2. Spot imbalances over three months.
3. Prepare two quantified options per imbalance.
4. List decisions to take and by whom.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Balance table, options, decisions, assumptions.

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
Préparer une réunion mensuelle qui tranche entre ventes, stock et capacité.

# Données fournies
- Valeurs prévues : {{FORECAST_VALUES}}
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Limites de ressources : {{RESOURCE_LIMITS}}

# Méthode
1. Compare prévision, stock disponible et capacité.
2. Repère les déséquilibres sur trois mois.
3. Prépare deux options chiffrées par déséquilibre.
4. Liste les décisions à prendre et par qui.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau d'équilibre, options, décisions, hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Balance table, options, decisions, assumptions.

**FR.** Tableau d'équilibre, options, décisions, hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** April: need 5,200, capacity 4,600, stock 300. Shortfall 300: overtime or two customers postponed.

**FR.** Avril : besoin 5 200, capacité 4 600, stock 300. Manque 300 : heures supplémentaires ou report de deux clients.

## VALIDATION · VALIDATION

**EN.** Opening stock + production − demand = closing stock, each month.

**FR.** Stock initial + production − demande = stock final, chaque mois.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using the sales target as a forecast.
- Leaving without a decision.

**FR**

- Utiliser l'objectif de vente comme prévision.
- Sortir sans décision.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Target and forecast are two numbers. Show both.
>
> **FR.** Objectif et prévision sont deux chiffres. Affichez les deux.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-002](GR-SCM-002.md) · Compute safety stock and reorder point · Calculer un stock de sécurité et un point de commande
- [GR-XLS-032](../../04-Excel/prompts/GR-XLS-032.md) · Prepare balance sheet schedules · Préparer les tableaux du bilan
- [GR-DAT-008](../../08-Data-Analysis/prompts/GR-DAT-008.md) · Forecast a monthly series and measure the error · Prévoir une série mensuelle et mesurer l'erreur

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
