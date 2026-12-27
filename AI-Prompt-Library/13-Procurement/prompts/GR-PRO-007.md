# GR-PRO-007 · Detect split purchase orders

### Détecter un fractionnement de commandes

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-007)

| Field | Value |
|---|---|
| **ID** | GR-PRO-007 |
| **CATEGORY** | Procurement · Manage suppliers |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Spot orders split below an approval threshold.

**FR.** Repérer des commandes découpées sous un seuil d'approbation.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SUPPLIER_DATA}}` | Supplier data | Données fournisseurs | order;supplier;promised;received;price · commande;fournisseur;promis;reçu;prix |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot orders split below an approval threshold.

# Data supplied
- Supplier data: {{SUPPLIER_DATA}}
- Threshold: {{THRESHOLD}}
- Period: {{DATE_RANGE}}

# Method
1. Look for amounts between 90 and 100% of {{THRESHOLD}}.
2. Group by supplier, item, buyer and close days.
3. Compare the total with the threshold.
4. Write a neutral question and possible explanations.

# Rules
- Present facts, never an accusation.
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Groups found, total, question, legitimate explanations.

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
Repérer des commandes découpées sous un seuil d'approbation.

# Données fournies
- Données fournisseurs : {{SUPPLIER_DATA}}
- Seuil : {{THRESHOLD}}
- Période : {{DATE_RANGE}}

# Méthode
1. Cherche les montants entre 90 et 100 % de {{THRESHOLD}}.
2. Regroupe par fournisseur, article, acheteur et jours proches.
3. Compare le cumul au seuil.
4. Écris une question neutre et les explications possibles.

# Règles
- Présente des faits, jamais une accusation.
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Groupes trouvés, cumul, question, explications légitimes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Groups found, total, question, legitimate explanations.

**FR.** Groupes trouvés, cumul, question, explications légitimes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** S03, 6 to 9 October: four orders of 9,800, same item, buyer B2. Total 39,200 against a threshold of 10,000.

**FR.** S03, 6 au 9 octobre : quatre commandes de 9 800, même article, acheteur B2. Cumul 39 200 pour un seuil de 10 000.

## VALIDATION · VALIDATION

**EN.** Do scheduled deliveries explain the dates?

**FR.** Des livraisons planifiées expliquent-elles les dates ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Accusing the buyer before asking.
- Searching identical amounts only.

**FR**

- Accuser l'acheteur avant de demander.
- Chercher seulement des montants identiques.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The threshold is sometimes badly set. If everyone bypasses it, review it too.
>
> **FR.** Le seuil est parfois mal placé. Si tout le monde le contourne, revoyez-le aussi.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-008](GR-PRO-008.md) · Analyse purchase spend · Analyser les dépenses d'achat
- [GR-SAL-004](../../12-Sales-Marketing/prompts/GR-SAL-004.md) · Detect customers at risk of leaving · Détecter les clients qui risquent de partir
- [GR-DAX-015](../../06-DAX/prompts/GR-DAX-015.md) · Detect stock-outs in DAX · Détecter les ruptures de stock en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
