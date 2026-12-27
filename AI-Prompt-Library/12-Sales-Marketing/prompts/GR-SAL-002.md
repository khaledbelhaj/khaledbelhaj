# GR-SAL-002 · Prepare a customer meeting

### Préparer un rendez-vous client

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-002)

| Field | Value |
|---|---|
| **ID** | GR-SAL-002 |
| **CATEGORY** | Sales & Marketing · Sales |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Arrive with the right questions and a next step in mind.

**FR.** Arriver avec les bonnes questions et une étape suivante en tête.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CUSTOMER_PROFILE}}` | Customer profile | Profil du client | Distributor, 14 orders, customer since 2024 · Distributeur, 14 commandes, client depuis 2024 |
| `{{MEETING_DESCRIPTION}}` | Meeting description | Description de la réunion | Supplier review, Tuesday 2 pm, 30 minutes · Revue fournisseur, mardi 14 h, 30 minutes |
| `{{OFFER_DESCRIPTION}}` | Offer description | Description de l'offre | Report refreshed nightly, 2 training sessions · Rapport actualisé chaque nuit, 2 formations |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Arrive with the right questions and a next step in mind.

# Data supplied
- Customer profile: {{CUSTOMER_PROFILE}}
- Meeting description: {{MEETING_DESCRIPTION}}
- Offer description: {{OFFER_DESCRIPTION}}

# Method
1. Summarise what is known and assumed about the customer.
2. Write six open questions.
3. Prepare an answer to the three likely objections.
4. Suggest the commitment to obtain at the end.

# Rules
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page sheet to reread ten minutes before.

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
Arriver avec les bonnes questions et une étape suivante en tête.

# Données fournies
- Profil du client : {{CUSTOMER_PROFILE}}
- Description de la réunion : {{MEETING_DESCRIPTION}}
- Description de l'offre : {{OFFER_DESCRIPTION}}

# Méthode
1. Résume ce que l'on sait et ce que l'on suppose sur le client.
2. Écris six questions ouvertes.
3. Prépare une réponse aux trois objections probables.
4. Propose l'engagement à obtenir en fin de rendez-vous.

# Règles
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'une page à relire dix minutes avant.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page sheet to reread ten minutes before.

**FR.** Fiche d'une page à relire dix minutes avant.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Question: "What happens in your company when a stock hits zero?"

**FR.** Question : « Que se passe-t-il chez vous quand un stock tombe à zéro ? »

## VALIDATION · VALIDATION

**EN.** Assumptions are marked as such.

**FR.** Les suppositions sont marquées comme telles.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Preparing a speech rather than questions.
- Leaving without a follow-up date.

**FR**

- Préparer un discours plutôt que des questions.
- Partir sans date de suite.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Count your speaking time. Beyond half, you are presenting instead of understanding.
>
> **FR.** Comptez votre temps de parole. Au-delà de la moitié, vous présentez au lieu de comprendre.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-006](../../10-Management-Control/prompts/GR-CTL-006.md) · Prepare a budget discussion · Préparer un dialogue budgétaire
- [GR-EXE-003](../../25-Executive-Management/prompts/GR-EXE-003.md) · Prepare a board meeting · Préparer un conseil d'administration
- [GR-GEN-003](../../01-General-AI/prompts/GR-GEN-003.md) · Prepare a useful meeting · Préparer une réunion utile

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
