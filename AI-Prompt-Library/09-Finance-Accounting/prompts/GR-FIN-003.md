# GR-FIN-003 · Test the year-end cut-off

### Vérifier la séparation des exercices

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-003)

| Field | Value |
|---|---|
| **ID** | GR-FIN-003 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Make sure each sale and purchase is recorded in the right period.

**FR.** S'assurer que chaque vente et chaque achat est enregistré dans la bonne période.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{SHIPMENT_DATA}}` | Shipment data | Données d'expédition | carrier;zone;promised;actual;cost · transporteur;zone;délai promis;réel;coût |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{MATERIALITY}}` | Materiality | Seuil de signification | 5,000 or 5% · 5 000 ou 5 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make sure each sale and purchase is recorded in the right period.

# Data supplied
- Invoice lines: {{INVOICE_LINES}}
- Shipment data: {{SHIPMENT_DATA}}
- Closing date: {{CLOSING_DATE}}
- Materiality: {{MATERIALITY}}

# Method
1. Isolate invoices and deliveries in the fifteen days around {{CLOSING_DATE}}.
2. Compare the delivery date, not just the invoice date.
3. Classify each case: right period, belongs to the closed year, to defer.
4. Quantify the effect on profit and keep cases above {{MATERIALITY}}.

# Rules
- The recognition event depends on the contract and local accounting rules: ask for them if missing.
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Case table, missing document, effect on profit, entries to be approved.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste financier et comptable méthodique.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
S'assurer que chaque vente et chaque achat est enregistré dans la bonne période.

# Données fournies
- Lignes de factures : {{INVOICE_LINES}}
- Données d'expédition : {{SHIPMENT_DATA}}
- Date de clôture : {{CLOSING_DATE}}
- Seuil de signification : {{MATERIALITY}}

# Méthode
1. Isole factures et livraisons des quinze jours autour de {{CLOSING_DATE}}.
2. Compare la date de livraison, pas seulement la date de facture.
3. Classe chaque cas : bonne période, à rattacher à l'exercice clos, à reporter.
4. Chiffre l'effet sur le résultat et retiens les cas au-dessus de {{MATERIALITY}}.

# Règles
- Le fait générateur dépend du contrat et des règles comptables locales : demande-les si elles manquent.
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des cas, pièce manquante, effet sur le résultat, écritures à faire valider.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Case table, missing document, effect on profit, entries to be approved.

**FR.** Table des cas, pièce manquante, effet sur le résultat, écritures à faire valider.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Delivered 30 December, invoiced 4 January, 8,400: the sale belongs to the closed year. Effect: +8,400 of sales, less the cost of goods.

**FR.** Livraison le 30 décembre, facture le 4 janvier, 8 400 : la vente revient à l'exercice clos. Effet : +8 400 de ventes, moins le coût des articles.

## VALIDATION · VALIDATION

**EN.** Take three late-December deliveries and find their invoice.

**FR.** Prenez trois livraisons de fin décembre et retrouvez leur facture.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Relying on the invoice date alone.
- Correcting the sale and forgetting the inventory.

**FR**

- Se fier à la seule date de facture.
- Corriger la vente et oublier le stock.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the delivery note. The invoice tells when we wrote, not when we delivered.
>
> **FR.** Commencez par le bon de livraison. La facture raconte quand on a écrit, pas quand on a livré.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-006](../../06-DAX/prompts/GR-DAX-006.md) · Compare year on year on equal days · Comparer N et N-1 à nombre de jours égal
- [GR-FIN-006](GR-FIN-006.md) · Prepare accrual and prepayment entries · Préparer les écritures de régularisation
- [GR-CTL-004](../../10-Management-Control/prompts/GR-CTL-004.md) · Update a year-end forecast · Mettre à jour une prévision de fin d'année

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
