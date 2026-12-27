# GR-SCM-007 · Compare carrier performance

### Comparer la performance des transporteurs

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-007)

| Field | Value |
|---|---|
| **ID** | GR-SCM-007 |
| **CATEGORY** | Supply Chain · Logistics and organisation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Choose a carrier per zone by punctuality and cost.

**FR.** Choisir un transporteur par zone selon ponctualité et coût.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SHIPMENT_DATA}}` | Shipment data | Données d'expédition | carrier;zone;promised;actual;cost · transporteur;zone;délai promis;réel;coût |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{DECISION_CRITERIA}}` | Decision criteria | Critères de décision | Cost 40%, time 30%, risk 30% · Coût 40 %, délai 30 %, risque 30 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose a carrier per zone by punctuality and cost.

# Data supplied
- Shipment data: {{SHIPMENT_DATA}}
- Period: {{DATE_RANGE}}
- Decision criteria: {{DECISION_CRITERIA}}

# Method
1. Compute punctuality by carrier and zone.
2. Compare cost per shipment and per kilo.
3. Check the number of shipments behind each rate.
4. Suggest an allocation and the expected effect to verify.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Carrier-zone matrix, costs, allocation, caveats.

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
Choisir un transporteur par zone selon ponctualité et coût.

# Données fournies
- Données d'expédition : {{SHIPMENT_DATA}}
- Période : {{DATE_RANGE}}
- Critères de décision : {{DECISION_CRITERIA}}

# Méthode
1. Calcule la ponctualité par transporteur et par zone.
2. Compare le coût par envoi et par kilo.
3. Vérifie le nombre d'envois derrière chaque taux.
4. Propose une répartition et l'effet attendu à vérifier.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Matrice transporteur et zone, coûts, répartition, réserves.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Carrier-zone matrix, costs, allocation, caveats.

**FR.** Matrice transporteur et zone, coûts, répartition, réserves.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** South: C at 9.3% punctuality for 97.58 per shipment, D at 90.66. C is not the cheapest.

**FR.** Sud : C à 9,3 % de ponctualité pour 97,58 par envoi, D à 90,66. Le moins cher n'est pas C.

## VALIDATION · VALIDATION

**EN.** The conclusion holds without the ten largest shipments.

**FR.** La conclusion tient sans les dix plus gros envois.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading the overall average: C shows 72%.
- Comparing different zones.

**FR**

- Lire la moyenne nationale : C y affiche 72 %.
- Comparer des zones différentes.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The average hides the zone. Always go one level down.
>
> **FR.** La moyenne cache la zone. Descendez toujours d'un niveau.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-008](GR-SCM-008.md) · Check freight invoices · Contrôler les factures de transport
- [GR-PRO-005](../../13-Procurement/prompts/GR-PRO-005.md) · Score supplier performance · Noter la performance des fournisseurs
- [GR-XLS-037](../../04-Excel/prompts/GR-XLS-037.md) · Allocate shared costs · Répartir des charges communes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
