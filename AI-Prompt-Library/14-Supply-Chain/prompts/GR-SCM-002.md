# GR-SCM-002 · Compute safety stock and reorder point

### Calculer un stock de sécurité et un point de commande

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-002)

| Field | Value |
|---|---|
| **ID** | GR-SCM-002 |
| **CATEGORY** | Supply Chain · Inventory |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Set safety stock by variability and desired service.

**FR.** Fixer un stock de sécurité selon la variabilité et le service voulu.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{LEAD_TIME_DATA}}` | Lead time data | Délais d'approvisionnement | 30 days, standard deviation 9 · 30 jours, écart type de 9 |
| `{{SERVICE_TARGET}}` | Service target | Objectif de service | 95% availability · 95 % de disponibilité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Set safety stock by variability and desired service.

# Data supplied
- Stock movements: {{STOCK_MOVEMENTS}}
- Lead time data: {{LEAD_TIME_DATA}}
- Service target: {{SERVICE_TARGET}}

# Method
1. Measure mean and standard deviation of daily demand.
2. Add lead time variability if known.
3. Compute and explain the formula.
4. Say when it does not fit: rare or lumpy demand.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Detailed calculation, comparison with current setting, limits.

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
Fixer un stock de sécurité selon la variabilité et le service voulu.

# Données fournies
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Délais d'approvisionnement : {{LEAD_TIME_DATA}}
- Objectif de service : {{SERVICE_TARGET}}

# Méthode
1. Mesure moyenne et écart type de la demande journalière.
2. Ajoute la variabilité du délai si elle est connue.
3. Calcule et explique la formule.
4. Dis quand elle ne convient pas : demande rare ou par à-coups.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Calcul détaillé, comparaison au paramètre actuel, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Detailed calculation, comparison with current setting, limits.

**FR.** Calcul détaillé, comparaison au paramètre actuel, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** I028: 2.57 a day, standard deviation 9.37, lead time 30 days. Safety 85, reorder point 162, against 78 today.

**FR.** I028 : 2,57 par jour, écart type 9,37, délai 30 jours. Sécurité 85, point de commande 162, contre 78 aujourd'hui.

## VALIDATION · VALIDATION

**EN.** Replay last year with the new reorder point.

**FR.** Rejouez l'année passée avec le nouveau point de commande.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Applying "two weeks" to everything.
- Forgetting demand is not always regular.

**FR**

- Appliquer « deux semaines » à tout.
- Oublier que la demande n'est pas toujours régulière.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Replaying history convinces better than the formula.
>
> **FR.** Rejouer l'historique convainc mieux que la formule.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-049](../../04-Excel/prompts/GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande
- [GR-XLS-040](../../04-Excel/prompts/GR-XLS-040.md) · Find a break-even point · Trouver un seuil de rentabilité
- [GR-DAX-015](../../06-DAX/prompts/GR-DAX-015.md) · Detect stock-outs in DAX · Détecter les ruptures de stock en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
