# GR-SCM-008 · Check freight invoices

### Contrôler les factures de transport

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-008)

| Field | Value |
|---|---|
| **ID** | GR-SCM-008 |
| **CATEGORY** | Supply Chain · Logistics and organisation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Verify billed weight, rate and surcharges.

**FR.** Vérifier poids, tarif et suppléments facturés.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SHIPMENT_DATA}}` | Shipment data | Données d'expédition | carrier;zone;promised;actual;cost · transporteur;zone;délai promis;réel;coût |
| `{{PRICE_ASSUMPTIONS}}` | Price assumptions | Hypothèses de prix | Price 40, 5% variation · Prix 40, variation de 5 % |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Verify billed weight, rate and surcharges.

# Data supplied
- Shipment data: {{SHIPMENT_DATA}}
- Price assumptions: {{PRICE_ASSUMPTIONS}}
- Tolerance: {{TOLERANCE}}

# Method
1. Compare billed and actual weight.
2. Recompute the cost from the rate.
3. Look for a break date in the gaps.
4. Quantify the claim and list evidence.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Gaps by carrier, start date, amount, letter.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable logistique qui vérifie les données avant les formules.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Vérifier poids, tarif et suppléments facturés.

# Données fournies
- Données d'expédition : {{SHIPMENT_DATA}}
- Hypothèses de prix : {{PRICE_ASSUMPTIONS}}
- Tolérance : {{TOLERANCE}}

# Méthode
1. Compare poids facturé et réel.
2. Recalcule le coût selon le tarif.
3. Cherche une date de rupture dans les écarts.
4. Chiffre la réclamation et liste les preuves.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Écarts par transporteur, date de début, montant, courrier.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Gaps by carrier, start date, amount, letter.

**FR.** Écarts par transporteur, date de début, montant, courrier.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Carrier B: 15% extra weight since 1 July 2025, i.e. 1,494.81 to claim.

**FR.** Transporteur B : 15 % de poids en trop depuis le 1er juillet 2025, soit 1 494,81 à réclamer.

## VALIDATION · VALIDATION

**EN.** Does the contract provide for volumetric weight?

**FR.** Le contrat prévoit-il un poids volumétrique ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Claiming without reading the volume rule.
- Checking one month out of twelve.

**FR**

- Réclamer sans lire la règle de volume.
- Contrôler un mois sur douze.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A steady gap at the same percentage is not a mistake, it is a setting.
>
> **FR.** Un écart régulier au même pourcentage n'est pas une erreur, c'est un réglage.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-007](GR-SCM-007.md) · Compare carrier performance · Comparer la performance des transporteurs
- [GR-PRO-003](../../13-Procurement/prompts/GR-PRO-003.md) · Compute total cost of ownership · Calculer le coût total de possession
- [GR-FIN-004](../../09-Finance-Accounting/prompts/GR-FIN-004.md) · Find duplicate invoices · Rechercher les factures en double

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
