# GR-SCM-009 · Cut logistics costs without hurting service

### Réduire les coûts logistiques sans dégrader le service

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-009)

| Field | Value |
|---|---|
| **ID** | GR-SCM-009 |
| **CATEGORY** | Supply Chain · Logistics and organisation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find credible savings and their effect on customers.

**FR.** Trouver des économies crédibles et leur effet sur le client.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SHIPMENT_DATA}}` | Shipment data | Données d'expédition | carrier;zone;promised;actual;cost · transporteur;zone;délai promis;réel;coût |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{SERVICE_TARGET}}` | Service target | Objectif de service | 95% availability · 95 % de disponibilité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find credible savings and their effect on customers.

# Data supplied
- Shipment data: {{SHIPMENT_DATA}}
- Cost structure: {{COST_STRUCTURE}}
- Service target: {{SERVICE_TARGET}}

# Method
1. Break cost down by zone, weight and urgency.
2. Look for shipments to consolidate and avoidable rushes.
3. Quantify each lead with its assumption.
4. Note the effect on lead time and customer.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Breakdown, leads, assumptions, customer effect, suggested trial.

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
Trouver des économies crédibles et leur effet sur le client.

# Données fournies
- Données d'expédition : {{SHIPMENT_DATA}}
- Structure des coûts : {{COST_STRUCTURE}}
- Objectif de service : {{SERVICE_TARGET}}

# Méthode
1. Décompose le coût par zone, poids et urgence.
2. Cherche envois regroupables et urgences évitables.
3. Chiffre chaque piste avec hypothèse.
4. Note l'effet sur délai et client.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Décomposition, pistes, hypothèses, effet client, essai proposé.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Breakdown, leads, assumptions, customer effect, suggested trial.

**FR.** Décomposition, pistes, hypothèses, effet client, essai proposé.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Export makes 52% of cost for 24% of weight. Start there.

**FR.** L'Export fait 52 % du coût pour 24 % du poids. Commencer là.

## VALIDATION · VALIDATION

**EN.** A four-week trial before rollout.

**FR.** Un essai de quatre semaines avant généralisation.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for a rate cut before looking at your own rushes.
- Forgetting the customer effect.

**FR**

- Demander une baisse de tarif avant de regarder ses propres urgences.
- Oublier l'effet sur le client.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An urgent delivery is often born from a late order. Look upstream.
>
> **FR.** La livraison urgente naît souvent d'une commande tardive. Cherchez en amont.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-007](GR-SCM-007.md) · Compare carrier performance · Comparer la performance des transporteurs
- [GR-PRO-006](../../13-Procurement/prompts/GR-PRO-006.md) · Analyse actual delivery lead times · Analyser les délais de livraison réels
- [GR-SAL-010](../../12-Sales-Marketing/prompts/GR-SAL-010.md) · Assess a campaign's results · Évaluer les résultats d'une campagne

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
