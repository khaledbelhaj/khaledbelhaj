# GR-CTL-009 · Compute a customer's real profitability

### Calculer la rentabilité réelle d'un client

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-009)

| Field | Value |
|---|---|
| **ID** | GR-CTL-009 |
| **CATEGORY** | Management Control · Costs and profitability |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** See what is left of a margin after rebates, deliveries, returns and payment delays.

**FR.** Voir ce qu'il reste d'une marge après remises, livraisons, retours et délais de paiement.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SALES_DATA}}` | Sales data | Données de ventes | order;date;customer;product;quantity;amount · commande;date;client;produit;quantité;montant |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{ACTIVITY_DRIVERS}}` | Activity drivers | Facteurs d'activité | Number of parcels, opening hours · Nombre de colis, heures ouvertes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
See what is left of a margin after rebates, deliveries, returns and payment delays.

# Data supplied
- Sales data: {{SALES_DATA}}
- Cost structure: {{COST_STRUCTURE}}
- Activity drivers: {{ACTIVITY_DRIVERS}}

# Method
1. Start from each customer's gross margin.
2. Deduct rebates, deliveries, returns, time spent and the cost of payment delay.
3. Rank customers before and after these costs.
4. Suggest one action per loss-making customer, without starting with termination.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Waterfall by customer, ranking before and after, actions.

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
Voir ce qu'il reste d'une marge après remises, livraisons, retours et délais de paiement.

# Données fournies
- Données de ventes : {{SALES_DATA}}
- Structure des coûts : {{COST_STRUCTURE}}
- Facteurs d'activité : {{ACTIVITY_DRIVERS}}

# Méthode
1. Pars de la marge brute de chaque client.
2. Retire remises, livraisons, retours, temps passé et coût du délai de paiement.
3. Classe les clients avant et après ces coûts.
4. Propose une action par client perdant, sans commencer par la rupture.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cascade par client, classement avant et après, actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Waterfall by customer, ranking before and after, actions.

**FR.** Cascade par client, classement avant et après, actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Customer at 48,000: margin 14,400, rebate 2,400, 96 deliveries at 75, 90-day delay at 8% (947). What is left: 3,853, or 8.0%.

**FR.** Client à 48 000 : marge 14 400, remise 2 400, 96 livraisons à 75, délai de 90 jours à 8 % (947). Reste 3 853, soit 8,0 %.

## VALIDATION · VALIDATION

**EN.** The sum of assigned costs matches actual costs.

**FR.** La somme des coûts attribués correspond aux coûts réels.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Condemning a customer on an average cost.
- Forgetting what they add to purchasing volumes.

**FR**

- Condamner un client sur un coût moyen.
- Oublier ce qu'il apporte aux volumes d'achat.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Offer a minimum order first. Delivery is often what eats the margin.
>
> **FR.** Proposez d'abord un minimum de commande. C'est souvent la livraison qui mange la marge.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-007](GR-CTL-007.md) · Analyse profitability by product · Analyser la rentabilité par produit
- [GR-XLS-038](../../04-Excel/prompts/GR-XLS-038.md) · Track collections and DSO · Suivre les encaissements et le DSO
- [GR-FIN-012](../../09-Finance-Accounting/prompts/GR-FIN-012.md) · Analyse receivables by age · Analyser les créances clients par ancienneté

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
