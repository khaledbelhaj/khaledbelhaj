# GR-FIN-006 · Prepare accrual and prepayment entries

### Préparer les écritures de régularisation

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-006)

| Field | Value |
|---|---|
| **ID** | GR-FIN-006 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Assign expenses and income to the right period.

**FR.** Rattacher charges et produits à la bonne période.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{ACCOUNT_TYPES}}` | Accounts and their type | Comptes et leur type | 512000 Bank = asset · 512000 Banque = actif |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Assign expenses and income to the right period.

# Data supplied
- Invoice lines: {{INVOICE_LINES}}
- Closing date: {{CLOSING_DATE}}
- Accounts and their type: {{ACCOUNT_TYPES}}

# Method
1. Spot services straddling {{CLOSING_DATE}}.
2. Compute each period's share pro rata by days.
3. Suggest entry and reversal.
4. List expected invoices not received.

# Rules
- Accounts and thresholds follow the country's accounting standards: the accountant validates.
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Calculation table, suggested entries, reversals, missing documents.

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
Rattacher charges et produits à la bonne période.

# Données fournies
- Lignes de factures : {{INVOICE_LINES}}
- Date de clôture : {{CLOSING_DATE}}
- Comptes et leur type : {{ACCOUNT_TYPES}}

# Méthode
1. Repère les services à cheval sur {{CLOSING_DATE}}.
2. Calcule la part de chaque période au prorata des jours.
3. Propose écriture et extourne.
4. Liste les factures attendues non reçues.

# Règles
- Les comptes et seuils suivent le référentiel comptable du pays : l'expert-comptable valide.
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table de calcul, écritures proposées, extournes, pièces manquantes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Calculation table, suggested entries, reversals, missing documents.

**FR.** Table de calcul, écritures proposées, extournes, pièces manquantes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Insurance of 3,650 from 1 October to 30 September: 92 days in the year, i.e. 920. Prepaid: 2,730.

**FR.** Assurance de 3 650 du 1er octobre au 30 septembre : 92 jours sur l'exercice, soit 920. Charge constatée d'avance : 2 730.

## VALIDATION · VALIDATION

**EN.** Current-year share + deferred share = invoice.

**FR.** Part de l'exercice + part reportée = facture.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting in months when the contract counts in days.
- Forgetting the reversal.

**FR**

- Compter en mois quand le contrat compte en jours.
- Oublier l'extourne.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep last year's list. Omissions repeat every year.
>
> **FR.** Gardez la liste de l'an dernier. Les oublis se répètent chaque année.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-003](GR-FIN-003.md) · Test the year-end cut-off · Vérifier la séparation des exercices
- [GR-FIN-002](GR-FIN-002.md) · Check that journal entries balance · Contrôler l'équilibre des écritures comptables
- [GR-AGT-005](../../16-AI-Agents/prompts/GR-AGT-005.md) · Accounting assistant agent · Agent assistant comptable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
