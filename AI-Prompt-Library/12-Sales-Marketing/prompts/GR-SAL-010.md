# GR-SAL-010 · Assess a campaign's results

### Évaluer les résultats d'une campagne

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-010)

| Field | Value |
|---|---|
| **ID** | GR-SAL-010 |
| **CATEGORY** | Sales & Marketing · Marketing and communication |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Judge a campaign on real contribution, not on clicks.

**FR.** Juger une campagne sur sa contribution réelle, pas sur les clics.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CAMPAIGN_DATA}}` | Campaign data | Données de campagne | spend;leads;sales · dépense;contacts;ventes |
| `{{CAMPAIGN_GOAL}}` | Campaign goal | Objectif de la campagne | 20 new profitable customers · 20 nouveaux clients rentables |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Judge a campaign on real contribution, not on clicks.

# Data supplied
- Campaign data: {{CAMPAIGN_DATA}}
- Campaign goal: {{CAMPAIGN_GOAL}}
- Cost structure: {{COST_STRUCTURE}}

# Method
1. Link spending, leads, sales and margin.
2. Compute cost per useful lead and per customer won.
3. Compare with a period or group without the campaign.
4. Conclude: continue, fix, stop.

# Rules
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Funnel, costs, comparison, decision, limits.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller commercial honnête et orienté client.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Juger une campagne sur sa contribution réelle, pas sur les clics.

# Données fournies
- Données de campagne : {{CAMPAIGN_DATA}}
- Objectif de la campagne : {{CAMPAIGN_GOAL}}
- Structure des coûts : {{COST_STRUCTURE}}

# Méthode
1. Relie dépenses, contacts, ventes et marge.
2. Calcule coût par contact utile et par client gagné.
3. Compare avec une période ou un groupe sans campagne.
4. Conclus : poursuivre, corriger, arrêter.

# Règles
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Entonnoir, coûts, comparaison, décision, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Funnel, costs, comparison, decision, limits.

**FR.** Entonnoir, coûts, comparaison, décision, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 5,000 spent, 20 customers won, 4,200 margin in the first year: worthwhile only if they stay.

**FR.** 5 000 dépensés, 20 clients gagnés, marge 4 200 la première année : utile seulement si les clients restent.

## VALIDATION · VALIDATION

**EN.** Would the attributed sales have happened without the campaign?

**FR.** Les ventes attribuées auraient-elles eu lieu sans campagne ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Celebrating impressions.
- Forgetting time spent in costs.

**FR**

- Célébrer les impressions.
- Oublier le temps passé dans les coûts.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Set the stop threshold before launch. Afterwards there is always an excuse.
>
> **FR.** Décidez du seuil d'arrêt avant le lancement. Après, on trouve toujours une excuse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-050](../../04-Excel/prompts/GR-XLS-050.md) · Analyse sales by region and product · Analyser des ventes par région et produit
- [GR-SCM-009](../../14-Supply-Chain/prompts/GR-SCM-009.md) · Cut logistics costs without hurting service · Réduire les coûts logistiques sans dégrader le service
- [GR-CTL-009](../../10-Management-Control/prompts/GR-CTL-009.md) · Compute a customer's real profitability · Calculer la rentabilité réelle d'un client

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
