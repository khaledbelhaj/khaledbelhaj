# GR-SAL-006 · Answer price objections

### Répondre aux objections sur le prix

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-006)

| Field | Value |
|---|---|
| **ID** | GR-SAL-006 |
| **CATEGORY** | Sales & Marketing · Sales |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Answer calmly with value, without a reflex discount.

**FR.** Répondre avec calme et valeur, sans céder de remise par réflexe.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OBJECTION_TEXT}}` | Objection heard | Objection entendue | It is too expensive · C'est trop cher |
| `{{OFFER_DESCRIPTION}}` | Offer description | Description de l'offre | Report refreshed nightly, 2 training sessions · Rapport actualisé chaque nuit, 2 formations |
| `{{PROOF_POINTS}}` | Available evidence | Preuves disponibles | Three reports delivered, certificates attached · Trois rapports livrés, attestations jointes |
| `{{NEGOTIATION_LIMITS}}` | Negotiation limits | Limites de négociation | Discount of 10% at most · Remise de 10 % au plus |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Answer calmly with value, without a reflex discount.

# Data supplied
- Objection heard: {{OBJECTION_TEXT}}
- Offer description: {{OFFER_DESCRIPTION}}
- Available evidence: {{PROOF_POINTS}}
- Negotiation limits: {{NEGOTIATION_LIMITS}}

# Method
1. Identify the real objection: budget, value, competition or timing.
2. Ask a question before answering.
3. Offer a trade rather than a discount.
4. State when to walk away.

# Rules
- Respect {{NEGOTIATION_LIMITS}} and offer nothing beyond.
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three short answers, possible trade, limit.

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
Répondre avec calme et valeur, sans céder de remise par réflexe.

# Données fournies
- Objection entendue : {{OBJECTION_TEXT}}
- Description de l'offre : {{OFFER_DESCRIPTION}}
- Preuves disponibles : {{PROOF_POINTS}}
- Limites de négociation : {{NEGOTIATION_LIMITS}}

# Méthode
1. Identifie la vraie objection : budget, valeur, concurrence ou moment.
2. Pose une question avant de répondre.
3. Propose un échange plutôt qu'une remise.
4. Indique quand se retirer.

# Règles
- Respecte {{NEGOTIATION_LIMITS}} et ne propose rien au-delà.
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois réponses courtes, échange possible, limite.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three short answers, possible trade, limit.

**FR.** Trois réponses courtes, échange possible, limite.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Compared with what?" then "We can reduce the scope to the first site".

**FR.** « Par rapport à quoi ? » puis « Nous pouvons réduire le périmètre au premier site ».

## VALIDATION · VALIDATION

**EN.** Each concession has something in return.

**FR.** Chaque concession a une contrepartie.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Cutting the price before understanding.
- Criticising the competitor.

**FR**

- Baisser le prix avant d'avoir compris.
- Critiquer le concurrent.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An immediate discount says the first price was not serious.
>
> **FR.** Une remise accordée tout de suite dit que le premier prix n'était pas sérieux.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-029](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-029.md) · Support users attached to Excel · Accompagner les utilisateurs attachés à Excel
- [GR-CTL-006](../../10-Management-Control/prompts/GR-CTL-006.md) · Prepare a budget discussion · Préparer un dialogue budgétaire
- [GR-XLS-083](../../04-Excel/prompts/GR-XLS-083.md) · Ask Copilot in Excel properly · Bien demander à Copilot dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
