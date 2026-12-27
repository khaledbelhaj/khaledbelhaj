# GR-PRO-009 · Assess supplier dependency risk

### Évaluer le risque de dépendance fournisseur

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-009)

| Field | Value |
|---|---|
| **ID** | GR-PRO-009 |
| **CATEGORY** | Procurement · Manage suppliers |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Spot purchases that would stop with a single supplier.

**FR.** Repérer les achats qui s'arrêteraient avec un seul fournisseur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SUPPLIER_DATA}}` | Supplier data | Données fournisseurs | order;supplier;promised;received;price · commande;fournisseur;promis;reçu;prix |
| `{{ITEM_LIST}}` | Item list | Liste des articles | item;family;cost;lead time · article;famille;coût;délai |
| `{{RISK_PRIORITIES}}` | Priority risks | Risques prioritaires | Confidentiality, wrong figure · Confidentialité, erreur de chiffre |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot purchases that would stop with a single supplier.

# Data supplied
- Supplier data: {{SUPPLIER_DATA}}
- Item list: {{ITEM_LIST}}
- Priority risks: {{RISK_PRIORITIES}}

# Method
1. Count real sources per important item.
2. Assess replacement time and effect of a stoppage.
3. Rank risks and their signals.
4. Suggest: second source, stock, clause, substitution.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Matrix, plan per risk, cost of protection.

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
Repérer les achats qui s'arrêteraient avec un seul fournisseur.

# Données fournies
- Données fournisseurs : {{SUPPLIER_DATA}}
- Liste des articles : {{ITEM_LIST}}
- Risques prioritaires : {{RISK_PRIORITIES}}

# Méthode
1. Compte les sources réelles par article important.
2. Évalue délai de remplacement et effet d'un arrêt.
3. Classe les risques et leurs signaux.
4. Propose : seconde source, stock, clause, substitution.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Matrice, plan par risque, coût de la protection.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Matrix, plan per risk, cost of protection.

**FR.** Matrice, plan par risque, coût de la protection.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Two different brands, one factory behind: that is a single source.

**FR.** Deux marques différentes, une seule usine derrière : c'est une source unique.

## VALIDATION · VALIDATION

**EN.** The backup supplier has delivered at least once.

**FR.** Le fournisseur de secours a livré au moins une fois.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Calling a name in a notebook a "second source".
- Protecting every item alike.

**FR**

- Appeler « deuxième source » un nom dans un carnet.
- Protéger tous les articles pareil.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Order a small quantity from the backup supplier every year.
>
> **FR.** Commandez une petite quantité au fournisseur de secours chaque année.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-002](../../01-General-AI/prompts/GR-GEN-002.md) · Compare two contracts clause by clause · Comparer deux contrats clause par clause
- [GR-GOV-004](../../21-AI-Governance/prompts/GR-GOV-004.md) · Assess the risks of an AI use case · Évaluer les risques d'un cas d'usage d'IA
- [GR-PRJ-004](../../22-Project-Management/prompts/GR-PRJ-004.md) · Set up a useful risk register · Établir un registre des risques utile

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
