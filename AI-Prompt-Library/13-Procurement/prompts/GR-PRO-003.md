# GR-PRO-003 · Compute total cost of ownership

### Calculer le coût total de possession

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-003)

| Field | Value |
|---|---|
| **ID** | GR-PRO-003 |
| **CATEGORY** | Procurement · Source and select |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Compare purchases on full cost, not on list price.

**FR.** Comparer des achats sur leur coût complet, pas sur le prix affiché.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OFFER_TABLE}}` | Offer table | Tableau des offres | supplier;price;lead time;quality;compliant · fournisseur;prix;délai;qualité;conforme |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{TIME_HORIZON}}` | Time horizon | Horizon de temps | 3 years · 3 ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare purchases on full cost, not on list price.

# Data supplied
- Offer table: {{OFFER_TABLE}}
- Cost structure: {{COST_STRUCTURE}}
- Time horizon: {{TIME_HORIZON}}

# Method
1. List costs: purchase, freight, installation, use, maintenance, exit.
2. Quantify each line over {{TIME_HORIZON}}.
3. Mark estimates and their range.
4. Give the duration at which the ranking changes.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Full table, switching duration, estimates to check.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es acheteur expérimenté, loyal et factuel.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comparer des achats sur leur coût complet, pas sur le prix affiché.

# Données fournies
- Tableau des offres : {{OFFER_TABLE}}
- Structure des coûts : {{COST_STRUCTURE}}
- Horizon de temps : {{TIME_HORIZON}}

# Méthode
1. Liste les coûts : achat, transport, installation, usage, entretien, sortie.
2. Chiffre chaque ligne sur {{TIME_HORIZON}}.
3. Marque les estimations et leur fourchette.
4. Donne la durée à partir de laquelle le classement change.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau complet, durée de bascule, estimations à vérifier.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Full table, switching duration, estimates to check.

**FR.** Tableau complet, durée de bascule, estimations à vérifier.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A: 12,000 + 2,400 a year. B: 16,000 + 1,100 a year. B becomes better after 3.1 years.

**FR.** A : 12 000 + 2 400 par an. B : 16 000 + 1 100 par an. B devient meilleur après 3,1 ans.

## VALIDATION · VALIDATION

**EN.** Consumables and energy are in the calculation.

**FR.** Les consommables et l'énergie figurent dans le calcul.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting the exit cost.
- Comparing different durations.

**FR**

- Oublier le coût de sortie.
- Comparer des durées différentes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask for parts prices before signing, not after.
>
> **FR.** Demandez le prix des pièces avant de signer, pas après.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-024](../../16-AI-Agents/prompts/GR-AGT-024.md) · Estimate an agent's cost and value · Estimer le coût et la valeur d'un agent
- [GR-CTL-011](../../10-Management-Control/prompts/GR-CTL-011.md) · Work out full cost by activity · Chiffrer un coût complet par activité
- [GR-SCM-008](../../14-Supply-Chain/prompts/GR-SCM-008.md) · Check freight invoices · Contrôler les factures de transport

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
