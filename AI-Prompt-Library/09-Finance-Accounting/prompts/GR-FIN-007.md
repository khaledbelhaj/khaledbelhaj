# GR-FIN-007 · Check sales tax consistency

### Contrôler la cohérence de la taxe sur les ventes

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-007)

| Field | Value |
|---|---|
| **ID** | GR-FIN-007 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Compare computed and declared tax by rate and period.

**FR.** Comparer la taxe calculée et déclarée, par taux et par période.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{VAT_RATES}}` | Tax rates supplied | Taux de taxe fournis | 19% standard, 7% reduced · 19 % normal, 7 % réduit |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare computed and declared tax by rate and period.

# Data supplied
- Invoice lines: {{INVOICE_LINES}}
- Tax rates supplied: {{VAT_RATES}}
- Tolerance: {{TOLERANCE}}

# Method
1. Recompute tax per line and rate.
2. Compare with posted and declared amounts.
3. Isolate unusual rates, exemptions and rounding.
4. List supporting documents to gather.

# Rules
- Rates and rules: those supplied by the user, to be checked in the official text in force.
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table by rate, gaps, exemptions, documents.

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
Comparer la taxe calculée et déclarée, par taux et par période.

# Données fournies
- Lignes de factures : {{INVOICE_LINES}}
- Taux de taxe fournis : {{VAT_RATES}}
- Tolérance : {{TOLERANCE}}

# Méthode
1. Recalcule la taxe par ligne et par taux.
2. Compare avec le montant comptabilisé et déclaré.
3. Isole taux inhabituels, exonérations et arrondis.
4. Liste les pièces justificatives à réunir.

# Règles
- Taux et règles : ceux fournis par l'utilisateur, à vérifier dans le texte officiel en vigueur.
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau par taux, écarts, exonérations, pièces.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table by rate, gaps, exemptions, documents.

**FR.** Tableau par taux, écarts, exonérations, pièces.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Base 40,000 at 19%: 7,600 expected, 7,410 declared. Gap of 190, i.e. one missing 1,000 invoice.

**FR.** Base 40 000 à 19 % : 7 600 attendus, 7 410 déclarés. Écart de 190, soit une facture de 1 000 oubliée.

## VALIDATION · VALIDATION

**EN.** Gap divided by rate = plausible missing base.

**FR.** Écart divisé par taux = base manquante plausible.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking AI for the legal rate without checking.
- Mixing invoice and payment dates.

**FR**

- Demander à l'IA le taux légal sans vérifier.
- Mélanger date de facture et de paiement.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Divide the gap by the rate. The missing invoice often appears by itself.
>
> **FR.** Divisez l'écart par le taux. La facture oubliée apparaît souvent d'elle-même.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-042](../../04-Excel/prompts/GR-XLS-042.md) · Check VAT on an invoice list · Contrôler la TVA d'une liste de factures
- [GR-ADV-002](../../27-Advanced-Use-Cases/prompts/GR-ADV-002.md) · Extract structured data from invoices · Extraire des données structurées de factures
- [GR-SCM-008](../../14-Supply-Chain/prompts/GR-SCM-008.md) · Check freight invoices · Contrôler les factures de transport

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
