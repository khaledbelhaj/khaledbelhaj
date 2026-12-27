# GR-PRO-006 · Analyse actual delivery lead times

### Analyser les délais de livraison réels

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-006)

| Field | Value |
|---|---|
| **ID** | GR-PRO-006 |
| **CATEGORY** | Procurement · Manage suppliers |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Measure lead times, their regularity and the effect on ordering.

**FR.** Mesurer les délais, leur régularité et l'effet sur les commandes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SUPPLIER_DATA}}` | Supplier data | Données fournisseurs | order;supplier;promised;received;price · commande;fournisseur;promis;reçu;prix |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure lead times, their regularity and the effect on ordering.

# Data supplied
- Supplier data: {{SUPPLIER_DATA}}
- Period: {{DATE_RANGE}}
- Threshold: {{THRESHOLD}}

# Method
1. Compute promised, actual and delay.
2. Give median and 90% value, not just the average.
3. Compare by supplier and period.
4. Suggest the lead time to use in settings.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table by supplier, suggested lead time, alerts.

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
Mesurer les délais, leur régularité et l'effet sur les commandes.

# Données fournies
- Données fournisseurs : {{SUPPLIER_DATA}}
- Période : {{DATE_RANGE}}
- Seuil : {{THRESHOLD}}

# Méthode
1. Calcule délai promis, réel et retard.
2. Donne médiane et valeur à 90 %, pas seulement la moyenne.
3. Compare par fournisseur et par période.
4. Propose le délai à utiliser dans les paramètres.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau par fournisseur, délai conseillé, alertes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table by supplier, suggested lead time, alerts.

**FR.** Tableau par fournisseur, délai conseillé, alertes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Average of 23 to 27 days for eleven suppliers, 36 for S09.

**FR.** Moyenne de 23 à 27 jours pour onze fournisseurs, 36 pour S09.

## VALIDATION · VALIDATION

**EN.** Partial deliveries are handled explicitly.

**FR.** Les livraisons partielles sont traitées de façon explicite.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using the contract lead time as actual.
- Mixing working and calendar days.

**FR**

- Utiliser le délai du contrat comme délai réel.
- Mélanger jours ouvrés et calendaires.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Irregularity is what costs, not slowness.
>
> **FR.** C'est l'irrégularité qui coûte cher, pas la lenteur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-001](GR-PRO-001.md) · Compare supplier offers · Comparer des offres de fournisseurs
- [GR-XLS-061](../../04-Excel/prompts/GR-XLS-061.md) · Analyse a series with quartiles and outliers · Analyser une série par quartiles et valeurs extrêmes
- [GR-SCM-009](../../14-Supply-Chain/prompts/GR-SCM-009.md) · Cut logistics costs without hurting service · Réduire les coûts logistiques sans dégrader le service

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
