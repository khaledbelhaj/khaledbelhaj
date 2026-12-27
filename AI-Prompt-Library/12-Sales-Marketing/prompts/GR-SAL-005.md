# GR-SAL-005 · Find relevant cross-sales

### Trouver des ventes complémentaires pertinentes

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-005)

| Field | Value |
|---|---|
| **ID** | GR-SAL-005 |
| **CATEGORY** | Sales & Marketing · Sales |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Offer a customer a useful product based on comparable purchases.

**FR.** Proposer à un client un produit utile à partir d'achats comparables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SALES_DATA}}` | Sales data | Données de ventes | order;date;customer;product;quantity;amount · commande;date;client;produit;quantité;montant |
| `{{PRODUCT_LIST}}` | Product list | Liste des produits | product;category;price · produit;catégorie;prix |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Offer a customer a useful product based on comparable purchases.

# Data supplied
- Sales data: {{SALES_DATA}}
- Product list: {{PRODUCT_LIST}}

# Method
1. Spot products bought together by comparable customers.
2. Measure frequency and number of customers.
3. Drop obvious or too rare associations.
4. Write an approach useful to the customer.

# Rules
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of customer, suggested product, evidence, sentence, caution.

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
Proposer à un client un produit utile à partir d'achats comparables.

# Données fournies
- Données de ventes : {{SALES_DATA}}
- Liste des produits : {{PRODUCT_LIST}}

# Méthode
1. Repère les produits achetés ensemble par des clients comparables.
2. Mesure la fréquence et le nombre de clients concernés.
3. Écarte les associations évidentes ou trop rares.
4. Écris une phrase d'approche utile au client.

# Règles
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table client, produit suggéré, preuve, phrase, prudence.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of customer, suggested product, evidence, sentence, caution.

**FR.** Table client, produit suggéré, preuve, phrase, prudence.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 12 of the top 19 customers bought P06 and P23 in the second half of 2025. C007 and C009 bought only P06.

**FR.** 12 des 19 premiers clients ont acheté P06 et P23 au second semestre 2025. C007 et C009 n'ont acheté que P06.

## VALIDATION · VALIDATION

**EN.** The association rests on at least ten customers.

**FR.** L'association repose sur au moins dix clients.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Offering a product already bought.
- Drawing a rule from two customers.

**FR**

- Proposer un produit déjà acheté.
- Tirer une règle de deux clients.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The question to ask: "would this product really help them?" If not, do not call.
>
> **FR.** La question à poser : « ce produit lui serait-il vraiment utile ? » Sinon, n'appelez pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-050](../../04-Excel/prompts/GR-XLS-050.md) · Analyse sales by region and product · Analyser des ventes par région et produit
- [GR-CTL-007](../../10-Management-Control/prompts/GR-CTL-007.md) · Analyse profitability by product · Analyser la rentabilité par produit
- [GR-AGT-009](../../16-AI-Agents/prompts/GR-AGT-009.md) · Sales agent · Agent commercial

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
