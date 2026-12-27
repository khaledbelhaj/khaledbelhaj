# GR-CTL-007 · Analyse profitability by product

### Analyser la rentabilité par produit

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-007)

| Field | Value |
|---|---|
| **ID** | GR-CTL-007 |
| **CATEGORY** | Management Control · Costs and profitability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Find what makes and loses money, with a visible allocation rule.

**FR.** Trouver ce qui gagne et perd de l'argent, avec la règle d'affectation visible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SALES_DATA}}` | Sales data | Données de ventes | order;date;customer;product;quantity;amount · commande;date;client;produit;quantité;montant |
| `{{SHARED_COSTS}}` | Shared costs | Coûts partagés | IT 372,000 · Informatique 372 000 |
| `{{ALLOCATION_KEYS}}` | Allocation keys | Clés de répartition | Headcount, floor area, workstations · Effectif, surface, nombre de postes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find what makes and loses money, with a visible allocation rule.

# Data supplied
- Sales data: {{SALES_DATA}}
- Shared costs: {{SHARED_COSTS}}
- Allocation keys: {{ALLOCATION_KEYS}}

# Method
1. Compute margin on direct cost.
2. Add shared costs using {{ALLOCATION_KEYS}}, separately.
3. Spot sales below cost.
4. Distinguish stop, reprice, keep.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table with two margin levels, products to act on, effect of stopping.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es contrôleur de gestion qui relie chaque écart à une action.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Trouver ce qui gagne et perd de l'argent, avec la règle d'affectation visible.

# Données fournies
- Données de ventes : {{SALES_DATA}}
- Coûts partagés : {{SHARED_COSTS}}
- Clés de répartition : {{ALLOCATION_KEYS}}

# Méthode
1. Calcule la marge sur coût direct.
2. Ajoute les coûts partagés selon {{ALLOCATION_KEYS}}, séparément.
3. Repère les ventes sous le coût.
4. Distingue arrêter, corriger le prix, garder.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau à deux niveaux de marge, produits à traiter, effet d'un arrêt.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table with two margin levels, products to act on, effect of stopping.

**FR.** Tableau à deux niveaux de marge, produits à traiter, effet d'un arrêt.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** P11: 21 orders below cost since October 2025, −4,055.04. Fix the price, do not stop.

**FR.** P11 : 21 commandes sous le coût depuis octobre 2025, −4 055,04. Corriger le prix, ne pas arrêter.

## VALIDATION · VALIDATION

**EN.** Sum of margins = company's total margin.

**FR.** Somme des marges = marge totale de l'entreprise.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stopping a product that covered fixed costs.
- Presenting an allocation key as truth.

**FR**

- Arrêter un produit qui couvrait des coûts fixes.
- Présenter une clé de répartition comme une vérité.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look at direct margin before any allocation. It is the only one debated on facts.
>
> **FR.** Regardez la marge directe avant toute répartition. C'est la seule qui se discute sur des faits.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-037](../../04-Excel/prompts/GR-XLS-037.md) · Allocate shared costs · Répartir des charges communes
- [GR-XLS-050](../../04-Excel/prompts/GR-XLS-050.md) · Analyse sales by region and product · Analyser des ventes par région et produit
- [GR-SAL-005](../../12-Sales-Marketing/prompts/GR-SAL-005.md) · Find relevant cross-sales · Trouver des ventes complémentaires pertinentes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
