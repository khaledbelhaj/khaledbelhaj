# GR-XLS-047 · Match order, receipt and invoice

### Rapprocher commande, réception et facture

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-047)

| Field | Value |
|---|---|
| **ID** | GR-XLS-047 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Stop an invoice before payment when it does not match what was ordered and received.

**FR.** Bloquer avant paiement une facture qui ne correspond pas à ce qui a été commandé et reçu.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORDER_LINES}}` | Order lines | Lignes de commande | Order, item, quantity, unit price · Commande, article, quantité, prix unitaire |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Stop an invoice before payment when it does not match what was ordered and received.

# Data supplied
- Order lines: {{ORDER_LINES}}
- Stock movements: {{STOCK_MOVEMENTS}}
- Invoice lines: {{INVOICE_LINES}}
- Tolerance: {{TOLERANCE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Group the three sources by order number and item.
2. Compare invoiced and received quantity, then invoiced and ordered price.
3. Classify: pay, pay in part, block.
4. Write the disputed amount and the question for the supplier.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table with three quantity columns and two price columns, status, disputed amount.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Bloquer avant paiement une facture qui ne correspond pas à ce qui a été commandé et reçu.

# Données fournies
- Lignes de commande : {{ORDER_LINES}}
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Lignes de factures : {{INVOICE_LINES}}
- Tolérance : {{TOLERANCE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Regroupe les trois sources par numéro de commande et article.
2. Compare quantité facturée et reçue, puis prix facturé et commandé.
3. Classe : à payer, à payer en partie, à bloquer.
4. Écris le montant contesté et la question au fournisseur.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau à trois colonnes de quantités et deux de prix, statut, montant contesté.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table with three quantity columns and two price columns, status, disputed amount.

**FR.** Tableau à trois colonnes de quantités et deux de prix, statut, montant contesté.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Ordered 100 at 12.50, received 96, invoiced 100: pay 1,200, dispute 50.

**FR.** Commandé 100 à 12,50, reçu 96, facturé 100 : payer 1 200, contester 50.

## VALIDATION · VALIDATION

**EN.** Amount to pay + disputed amount = invoice total.

**FR.** Montant à payer + montant contesté = total des factures.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing totals only.
- Forgetting partial receipts.

**FR**

- Comparer seulement les totaux.
- Oublier les réceptions en plusieurs fois.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with price differences. They come back with every order until someone notices.
>
> **FR.** Commencez par les écarts de prix. Ils reviennent à chaque commande tant que personne ne les voit.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-005](../../11-Human-Resources/prompts/GR-HRM-005.md) · Check pay equity between groups · Vérifier l'équité salariale entre groupes
- [GR-XLS-042](GR-XLS-042.md) · Check VAT on an invoice list · Contrôler la TVA d'une liste de factures
- [GR-FIN-005](../../09-Finance-Accounting/prompts/GR-FIN-005.md) · Check matching on customer and supplier accounts · Vérifier le lettrage des comptes de tiers

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
