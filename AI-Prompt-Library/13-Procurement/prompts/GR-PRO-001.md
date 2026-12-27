# GR-PRO-001 · Compare supplier offers

### Comparer des offres de fournisseurs

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-001)

| Field | Value |
|---|---|
| **ID** | GR-PRO-001 |
| **CATEGORY** | Procurement · Source and select |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Put different offers on a comparable basis before choosing.

**FR.** Mettre des offres différentes sur une base comparable avant de choisir.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OFFER_TABLE}}` | Offer table | Tableau des offres | supplier;price;lead time;quality;compliant · fournisseur;prix;délai;qualité;conforme |
| `{{REQUIREMENTS}}` | Requirements | Exigences | Delivery within 30 days, 24-month warranty · Livraison sous 30 jours, garantie de 24 mois |
| `{{SCORING_WEIGHTS}}` | Weights | Pondération | Price 40, lead time 20, quality 30, warranty 10 · Prix 40, délai 20, qualité 30, garantie 10 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Put different offers on a comparable basis before choosing.

# Data supplied
- Offer table: {{OFFER_TABLE}}
- Requirements: {{REQUIREMENTS}}
- Weights: {{SCORING_WEIGHTS}}

# Method
1. First exclude non-compliant offers with the reason.
2. Bring prices, quantities, lead times and terms to the same basis.
3. Apply {{SCORING_WEIGHTS}} and show the calculation.
4. Test another weighting and flag any change of winner.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Excluded offers, score table, sensitivity, supplier questions.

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
Mettre des offres différentes sur une base comparable avant de choisir.

# Données fournies
- Tableau des offres : {{OFFER_TABLE}}
- Exigences : {{REQUIREMENTS}}
- Pondération : {{SCORING_WEIGHTS}}

# Méthode
1. Élimine d'abord les offres non conformes, avec la raison.
2. Ramène prix, quantités, délais et conditions à la même base.
3. Applique {{SCORING_WEIGHTS}} et montre le calcul.
4. Teste une autre pondération et signale tout changement de gagnant.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Offres écartées, tableau de notes, sensibilité, questions aux fournisseurs.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Excluded offers, score table, sensitivity, supplier questions.

**FR.** Offres écartées, tableau de notes, sensibilité, questions aux fournisseurs.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** LOT-B: S04, the cheapest, is non-compliant and drops out. Price 40, lead time 20, quality 30, warranty 10: S08 leads with 96.4.

**FR.** LOT-B : S04, la moins chère, est non conforme et sort. Prix 40, délai 20, qualité 30, garantie 10 : S08 arrive en tête avec 96,4.

## VALIDATION · VALIDATION

**EN.** Weights were written before opening the offers.

**FR.** Les poids étaient écrits avant l'ouverture des offres.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Scoring a non-compliant offer.
- Tuning weights so that the favourite wins.

**FR**

- Noter une offre non conforme.
- Régler les poids pour que le favori gagne.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Compliance is a gate, not a score.
>
> **FR.** La conformité est une porte, pas une note.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-053](../../04-Excel/prompts/GR-XLS-053.md) · Compare supplier offers in Excel · Comparer des offres fournisseurs dans Excel
- [GR-AGT-007](../../16-AI-Agents/prompts/GR-AGT-007.md) · Procurement expert agent · Agent expert achats
- [GR-FIN-004](../../09-Finance-Accounting/prompts/GR-FIN-004.md) · Find duplicate invoices · Rechercher les factures en double

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
