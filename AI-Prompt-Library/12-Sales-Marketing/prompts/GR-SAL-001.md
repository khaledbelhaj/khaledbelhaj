# GR-SAL-001 · Write a convincing sales proposal

### Rédiger une proposition commerciale convaincante

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-001)

| Field | Value |
|---|---|
| **ID** | GR-SAL-001 |
| **CATEGORY** | Sales & Marketing · Sales |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Build an offer centred on the customer's problem, without unkeepable promises.

**FR.** Construire une offre centrée sur le problème du client, sans promesse intenable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CUSTOMER_NEED}}` | Customer need | Besoin du client | We wait ten days for the figures · Nous attendons les chiffres dix jours |
| `{{OFFER_DESCRIPTION}}` | Offer description | Description de l'offre | Report refreshed nightly, 2 training sessions · Rapport actualisé chaque nuit, 2 formations |
| `{{PROOF_POINTS}}` | Available evidence | Preuves disponibles | Three reports delivered, certificates attached · Trois rapports livrés, attestations jointes |
| `{{PRICING_ELEMENTS}}` | Pricing elements | Éléments de prix | Fixed fee of 6,000, two instalments · Forfait de 6 000, deux échéances |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build an offer centred on the customer's problem, without unkeepable promises.

# Data supplied
- Customer need: {{CUSTOMER_NEED}}
- Offer description: {{OFFER_DESCRIPTION}}
- Available evidence: {{PROOF_POINTS}}
- Pricing elements: {{PRICING_ELEMENTS}}

# Method
1. Restate the need in the customer's words.
2. Link each offer element to a stated need.
3. Support each benefit with {{PROOF_POINTS}}.
4. Present price, scope, exclusions and next step.

# Rules
- Do not make up any customer reference or quantified result.
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two-page proposal, need-answer table, points to confirm.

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
Construire une offre centrée sur le problème du client, sans promesse intenable.

# Données fournies
- Besoin du client : {{CUSTOMER_NEED}}
- Description de l'offre : {{OFFER_DESCRIPTION}}
- Preuves disponibles : {{PROOF_POINTS}}
- Éléments de prix : {{PRICING_ELEMENTS}}

# Méthode
1. Reformule le besoin avec les mots du client.
2. Relie chaque élément de l'offre à un besoin exprimé.
3. Appuie chaque bénéfice sur {{PROOF_POINTS}}.
4. Présente prix, périmètre, exclusions et prochaine étape.

# Règles
- Ne crée ni référence client, ni résultat chiffré.
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Proposition de deux pages, tableau besoin et réponse, points à confirmer.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two-page proposal, need-answer table, points to confirm.

**FR.** Proposition de deux pages, tableau besoin et réponse, points à confirmer.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Need: "we wait ten days for the figures". Answer: report refreshed nightly. Exclusion: history before 2023.

**FR.** Besoin : « nous attendons les chiffres dix jours ». Réponse : rapport actualisé chaque nuit. Exclusion : reprise de l'historique avant 2023.

## VALIDATION · VALIDATION

**EN.** Customers find their own words on the first page.

**FR.** Le client retrouve ses propres mots dans la première page.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting with your company's history.
- Forgetting what is not included.

**FR**

- Commencer par l'histoire de votre entreprise.
- Oublier ce qui n'est pas inclus.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write exclusions in plain sight. They prevent the third-month dispute.
>
> **FR.** Écrivez les exclusions noir sur blanc. Elles évitent la dispute du troisième mois.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-009](../../16-AI-Agents/prompts/GR-AGT-009.md) · Sales agent · Agent commercial
- [GR-SAL-005](GR-SAL-005.md) · Find relevant cross-sales · Trouver des ventes complémentaires pertinentes
- [GR-PBI-011](../../03-Power-BI/prompts/GR-PBI-011.md) · Make a model understandable to Copilot · Rendre un modèle compréhensible par Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
