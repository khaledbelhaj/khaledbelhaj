# GR-PRO-004 · Prepare a supplier negotiation

### Préparer une négociation fournisseur

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-004)

| Field | Value |
|---|---|
| **ID** | GR-PRO-004 |
| **CATEGORY** | Procurement · Source and select |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Arrive with goals, trades and a fallback.

**FR.** Arriver avec objectifs, contreparties et solution de repli.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OFFER_TABLE}}` | Offer table | Tableau des offres | supplier;price;lead time;quality;compliant · fournisseur;prix;délai;qualité;conforme |
| `{{NEGOTIATION_LIMITS}}` | Negotiation limits | Limites de négociation | Discount of 10% at most · Remise de 10 % au plus |
| `{{SUPPLIER_DATA}}` | Supplier data | Données fournisseurs | order;supplier;promised;received;price · commande;fournisseur;promis;reçu;prix |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Arrive with goals, trades and a fallback.

# Data supplied
- Offer table: {{OFFER_TABLE}}
- Negotiation limits: {{NEGOTIATION_LIMITS}}
- Supplier data: {{SUPPLIER_DATA}}

# Method
1. Analyse what the supplier gains and fears.
2. Set target, limit and fallback.
3. Prepare four trades: lead time, volume, term, price.
4. Write the opening and three questions.

# Rules
- Stay fair: no lie about a competing offer.
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page sheet, trades, questions, exit line.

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
Arriver avec objectifs, contreparties et solution de repli.

# Données fournies
- Tableau des offres : {{OFFER_TABLE}}
- Limites de négociation : {{NEGOTIATION_LIMITS}}
- Données fournisseurs : {{SUPPLIER_DATA}}

# Méthode
1. Analyse ce que le fournisseur gagne et craint.
2. Fixe objectif, limite et solution de repli.
3. Prépare quatre échanges : délai, volume, durée, prix.
4. Écris l'ouverture et trois questions.

# Règles
- Reste loyal : aucun mensonge sur une offre concurrente.
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'une page, échanges, questions, phrase de sortie.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page sheet, trades, questions, exit line.

**FR.** Fiche d'une page, échanges, questions, phrase de sortie.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** S05: prices 21.7% above others for the same items, 12.2% of our spend. Trade: annual commitment against alignment.

**FR.** S05 : prix 21,7 % au-dessus des autres pour les mêmes articles, 12,2 % de nos achats. Échange : engagement annuel contre alignement.

## VALIDATION · VALIDATION

**EN.** The fallback is real and quantified.

**FR.** La solution de repli est réelle et chiffrée.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Talking only about price.
- Announcing your limit in the first sentence.

**FR**

- Ne parler que du prix.
- Annoncer sa limite dès la première phrase.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Without a fallback, you are not negotiating, you are asking.
>
> **FR.** Sans solution de repli, vous ne négociez pas, vous demandez.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-006](GR-PRO-006.md) · Analyse actual delivery lead times · Analyser les délais de livraison réels
- [GR-PRJ-008](../../22-Project-Management/prompts/GR-PRJ-008.md) · Lead change with users · Conduire le changement auprès des utilisateurs
- [GR-SAL-002](../../12-Sales-Marketing/prompts/GR-SAL-002.md) · Prepare a customer meeting · Préparer un rendez-vous client

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
