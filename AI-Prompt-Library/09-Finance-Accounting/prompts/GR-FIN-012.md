# GR-FIN-012 · Analyse receivables by age

### Analyser les créances clients par ancienneté

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-012)

| Field | Value |
|---|---|
| **ID** | GR-FIN-012 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Measure late-payment risk and organise reminders.

**FR.** Mesurer le risque de retard et organiser les relances.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{AGEING_BANDS}}` | Ageing bands | Tranches d'ancienneté | 0, 1-30, 31-60, 61-90, over 90 days · 0, 1-30, 31-60, 61-90, plus de 90 jours |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure late-payment risk and organise reminders.

# Data supplied
- Invoice lines: {{INVOICE_LINES}}
- Closing date: {{CLOSING_DATE}}
- Ageing bands: {{AGEING_BANDS}}

# Method
1. Compute the balance due and delay at {{CLOSING_DATE}}.
2. Split by {{AGEING_BANDS}} and customer.
3. Spot concentration and worsening delays.
4. Suggest reminder order and tone.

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
Aged balance, priority customers, reminder plan.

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
Mesurer le risque de retard et organiser les relances.

# Données fournies
- Lignes de factures : {{INVOICE_LINES}}
- Date de clôture : {{CLOSING_DATE}}
- Tranches d'ancienneté : {{AGEING_BANDS}}

# Méthode
1. Calcule le reste dû et le retard à {{CLOSING_DATE}}.
2. Répartis selon {{AGEING_BANDS}} et par client.
3. Repère la concentration et les retards qui s'aggravent.
4. Propose l'ordre et le ton des relances.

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
Balance âgée, clients prioritaires, plan de relance.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Aged balance, priority customers, reminder plan.

**FR.** Balance âgée, clients prioritaires, plan de relance.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 147,684 due: 95,507 not yet due, 52,176 overdue, of which 21,480 for C007 alone.

**FR.** 147 684 dus : 95 507 non échus, 52 176 en retard, dont 21 480 pour C007 seul.

## VALIDATION · VALIDATION

**EN.** Total of bands = customer account balance.

**FR.** Total des tranches = solde du compte clients.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Chasing by age without looking at the amount.
- Forgetting partial payments.

**FR**

- Relancer selon l'ancienneté sans regarder le montant.
- Oublier les paiements partiels.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One call before the due date is worth three letters after it.
>
> **FR.** Un appel avant l'échéance vaut trois lettres après.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-029](../../04-Excel/prompts/GR-XLS-029.md) · Build an ageing report for unpaid invoices · Bâtir une balance âgée des factures impayées
- [GR-FIN-013](GR-FIN-013.md) · Write graduated customer reminders · Rédiger une relance client graduée
- [GR-XLS-014](../../04-Excel/prompts/GR-XLS-014.md) · Compute delays in working days · Calculer des délais en jours ouvrés

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
