# GR-FIN-004 · Find duplicate invoices

### Rechercher les factures en double

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-004)

| Field | Value |
|---|---|
| **ID** | GR-FIN-004 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Find supplier invoices posted or paid twice.

**FR.** Trouver les factures fournisseurs saisies ou payées deux fois.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find supplier invoices posted or paid twice.

# Data supplied
- Invoice lines: {{INVOICE_LINES}}
- Tolerance: {{TOLERANCE}}
- Period: {{DATE_RANGE}}

# Method
1. Look first for identical reference and amount.
2. Clean references and retry: spaces, dashes, zeros.
3. Look for same amount, same supplier, close dates.
4. Classify: certain, likely, to check.

# Rules
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Pair table, reason, amount at stake, action.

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
Trouver les factures fournisseurs saisies ou payées deux fois.

# Données fournies
- Lignes de factures : {{INVOICE_LINES}}
- Tolérance : {{TOLERANCE}}
- Période : {{DATE_RANGE}}

# Méthode
1. Cherche d'abord référence et montant identiques.
2. Nettoie les références puis recommence : espaces, tirets, zéros.
3. Cherche même montant, même fournisseur, dates proches.
4. Classe : certain, probable, à vérifier.

# Règles
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des paires, motif, montant en jeu, action.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Pair table, reason, amount at stake, action.

**FR.** Table des paires, motif, montant en jeu, action.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** FF-S08-2291, 7,310.40, posted on 8 and 22 July 2025.

**FR.** FF-S08-2291, 7 310,40, comptabilisée les 8 et 22 juillet 2025.

## VALIDATION · VALIDATION

**EN.** Request both documents before claiming a refund.

**FR.** Demandez les deux documents avant de réclamer un remboursement.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Taking monthly rent for a duplicate.
- Searching identical references only.

**FR**

- Prendre un loyer mensuel pour un doublon.
- Chercher les références identiques seulement.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "INV-0123" and "INV123" are often the same invoice. Clean before comparing.
>
> **FR.** « FA-0123 » et « FA123 » sont souvent la même facture. Nettoyez avant de comparer.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-030](../../04-Excel/prompts/GR-XLS-030.md) · Find which invoices one payment covers · Retrouver les factures payées par un seul virement
- [GR-SCM-008](../../14-Supply-Chain/prompts/GR-SCM-008.md) · Check freight invoices · Contrôler les factures de transport
- [GR-XLS-018](../../04-Excel/prompts/GR-XLS-018.md) · Find duplicates and decide which to keep · Repérer les doublons et décider lequel garder

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
