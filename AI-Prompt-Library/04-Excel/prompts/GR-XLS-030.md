# GR-XLS-030 · Find which invoices one payment covers

### Retrouver les factures payées par un seul virement

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-030)

| Field | Value |
|---|---|
| **ID** | GR-XLS-030 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Identify the combination of open invoices that explains a grouped receipt.

**FR.** Identifier la combinaison de factures ouvertes qui explique un encaissement groupé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BANK_LINES}}` | Bank statement lines | Lignes du relevé bancaire | date;description;amount · date;libellé;montant |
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
Identify the combination of open invoices that explains a grouped receipt.

# Data supplied
- Bank statement lines: {{BANK_LINES}}
- Invoice lines: {{INVOICE_LINES}}
- Tolerance: {{TOLERANCE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Isolate the payment and the same customer's open invoices.
2. Create a 0 or 1 choice column and the sum of selected invoices.
3. Set Solver: binary variables, difference as close to zero as possible.
4. If several combinations work, list them instead of choosing.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Setup, formula, possible combinations, question for the customer.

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
Identifier la combinaison de factures ouvertes qui explique un encaissement groupé.

# Données fournies
- Lignes du relevé bancaire : {{BANK_LINES}}
- Lignes de factures : {{INVOICE_LINES}}
- Tolérance : {{TOLERANCE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Isole le virement et les factures ouvertes du même client.
2. Crée une colonne de choix 0 ou 1 et la somme des factures retenues.
3. Règle le Solveur : variables binaires, écart le plus proche de zéro.
4. Si plusieurs combinaisons marchent, liste-les au lieu de choisir.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Mise en place, formule, combinaisons possibles, question au client.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Setup, formula, possible combinations, question for the customer.

**FR.** Mise en place, formule, combinaisons possibles, question au client.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Payment of 4,510: invoices of 1,240, 860 and 2,410 out of seven. `=SUMPRODUCT(B2:B8,C2:C8)` with C as 0 or 1.

**FR.** Virement de 4 510 : factures de 1 240, 860 et 2 410 parmi sept. `=SOMMEPROD(B2:B8;C2:C8)` avec C en 0 ou 1.

## VALIDATION · VALIDATION

**EN.** The selected sum equals the payment, within {{TOLERANCE}}.

**FR.** La somme retenue égale le virement, à {{TOLERANCE}} près.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Accepting the first combination found.
- Forgetting a credit note or a discount.

**FR**

- Accepter la première combinaison trouvée.
- Oublier un avoir ou un escompte.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMPRODUCT | SOMMEPROD | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Beyond twenty invoices, ask the customer for the remittance advice. It is faster than Solver.
>
> **FR.** Au-delà de vingt factures, demandez l'avis de paiement au client. C'est plus rapide que le Solveur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-004](../../09-Finance-Accounting/prompts/GR-FIN-004.md) · Find duplicate invoices · Rechercher les factures en double
- [GR-XLS-029](GR-XLS-029.md) · Build an ageing report for unpaid invoices · Bâtir une balance âgée des factures impayées
- [GR-CTL-009](../../10-Management-Control/prompts/GR-CTL-009.md) · Compute a customer's real profitability · Calculer la rentabilité réelle d'un client

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
