# GR-PRO-008 · Analyse purchase spend

### Analyser les dépenses d'achat

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-008)

| Field | Value |
|---|---|
| **ID** | GR-PRO-008 |
| **CATEGORY** | Procurement · Manage suppliers |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** See where the money goes and where action is possible.

**FR.** Voir où part l'argent et où une action est possible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SUPPLIER_DATA}}` | Supplier data | Données fournisseurs | order;supplier;promised;received;price · commande;fournisseur;promis;reçu;prix |
| `{{CATEGORY_LIST}}` | Category list | Liste des catégories | Billing, delivery, technical, other · Facturation, livraison, technique, autre |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
See where the money goes and where action is possible.

# Data supplied
- Supplier data: {{SUPPLIER_DATA}}
- Category list: {{CATEGORY_LIST}}
- Period: {{DATE_RANGE}}

# Method
1. Clean suppliers and categories.
2. Measure concentration and small orders.
3. Spot the same item bought at different prices.
4. Rank leads by effort and possible gain.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Breakdown, price gaps, ranked leads, limits.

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
Voir où part l'argent et où une action est possible.

# Données fournies
- Données fournisseurs : {{SUPPLIER_DATA}}
- Liste des catégories : {{CATEGORY_LIST}}
- Période : {{DATE_RANGE}}

# Méthode
1. Nettoie fournisseurs et familles.
2. Mesure concentration et petites commandes.
3. Repère un même article acheté à des prix différents.
4. Classe les pistes : effort et gain possible.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Répartition, écarts de prix, pistes classées, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Breakdown, price gaps, ranked leads, limits.

**FR.** Répartition, écarts de prix, pistes classées, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 2,289,355 spent, 12 suppliers, the largest weighs 12.2%. Aligning S05: about 49,800 to discuss.

**FR.** 2 289 355 dépensés, 12 fournisseurs, le premier pèse 12,2 %. Alignement de S05 : environ 49 800 à discuter.

## VALIDATION · VALIDATION

**EN.** The total equals purchase invoices for the period.

**FR.** Le total égale les factures d'achat de la période.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Announcing a price gap as a secured saving.
- Forgetting specification differences.

**FR**

- Annoncer un écart de prix comme une économie acquise.
- Oublier les différences de spécification.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A possible gain is not a gain. Write both columns.
>
> **FR.** Un gain possible n'est pas un gain. Écrivez les deux colonnes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-007](GR-PRO-007.md) · Detect split purchase orders · Détecter un fractionnement de commandes
- [GR-FIN-012](../../09-Finance-Accounting/prompts/GR-FIN-012.md) · Analyse receivables by age · Analyser les créances clients par ancienneté
- [GR-FIN-014](../../09-Finance-Accounting/prompts/GR-FIN-014.md) · Analyse working capital turnover · Analyser la rotation du besoin en fonds de roulement

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
