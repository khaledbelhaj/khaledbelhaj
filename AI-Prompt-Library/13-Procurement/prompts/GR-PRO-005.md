# GR-PRO-005 · Score supplier performance

### Noter la performance des fournisseurs

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-005)

| Field | Value |
|---|---|
| **ID** | GR-PRO-005 |
| **CATEGORY** | Procurement · Manage suppliers |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Assess suppliers with facts and a stable scale.

**FR.** Évaluer les fournisseurs avec des faits et un barème stable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SUPPLIER_DATA}}` | Supplier data | Données fournisseurs | order;supplier;promised;received;price · commande;fournisseur;promis;reçu;prix |
| `{{SCORING_WEIGHTS}}` | Weights | Pondération | Price 40, lead time 20, quality 30, warranty 10 · Prix 40, délai 20, qualité 30, garantie 10 |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Assess suppliers with facts and a stable scale.

# Data supplied
- Supplier data: {{SUPPLIER_DATA}}
- Weights: {{SCORING_WEIGHTS}}
- Period: {{DATE_RANGE}}

# Method
1. Measure punctuality, price, quality and responsiveness.
2. State the number of orders behind each score.
3. Convert into points with a written scale.
4. Sort: develop, keep, fix, leave.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table, scale, cases to review, supplier message.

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
Évaluer les fournisseurs avec des faits et un barème stable.

# Données fournies
- Données fournisseurs : {{SUPPLIER_DATA}}
- Pondération : {{SCORING_WEIGHTS}}
- Période : {{DATE_RANGE}}

# Méthode
1. Mesure ponctualité, prix, qualité et réactivité.
2. Précise le nombre de commandes derrière chaque note.
3. Transforme en points avec un barème écrit.
4. Classe : développer, garder, corriger, quitter.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau, barème, cas à examiner, message au fournisseur.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table, scale, cases to review, supplier message.

**FR.** Tableau, barème, cas à examiner, message au fournisseur.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** S09: 3.7% on time over 27 orders, 9 days late on average. The others: 62.5%.

**FR.** S09 : 3,7 % à l'heure sur 27 commandes, 9 jours de retard en moyenne. Les autres : 62,5 %.

## VALIDATION · VALIDATION

**EN.** A delay we caused is not counted against them.

**FR.** Un retard causé par nous n'est pas compté contre lui.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Ranking a supplier on two orders.
- Sharing the score without facts.

**FR**

- Classer un fournisseur sur deux commandes.
- Partager la note sans les faits.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show the supplier the data before the score. Sometimes they will fix yours.
>
> **FR.** Montrez les données au fournisseur avant la note. Il corrigera parfois les vôtres.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-053](../../04-Excel/prompts/GR-XLS-053.md) · Compare supplier offers in Excel · Comparer des offres fournisseurs dans Excel
- [GR-SCM-007](../../14-Supply-Chain/prompts/GR-SCM-007.md) · Compare carrier performance · Comparer la performance des transporteurs
- [GR-PRJ-006](../../22-Project-Management/prompts/GR-PRJ-006.md) · Analyse a change request · Analyser une demande de changement

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
