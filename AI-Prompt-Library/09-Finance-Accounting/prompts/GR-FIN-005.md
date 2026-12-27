# GR-FIN-005 · Check matching on customer and supplier accounts

### Vérifier le lettrage des comptes de tiers

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-005)

| Field | Value |
|---|---|
| **ID** | GR-FIN-005 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Spot unmatched invoices and payments on a third-party account.

**FR.** Repérer factures et paiements non rapprochés sur un compte de tiers.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LEDGER_LINES}}` | Ledger lines | Lignes du grand livre | date;reference;amount · date;référence;montant |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot unmatched invoices and payments on a third-party account.

# Data supplied
- Ledger lines: {{LEDGER_LINES}}
- Closing date: {{CLOSING_DATE}}
- Tolerance: {{TOLERANCE}}

# Method
1. Group by third party and reference.
2. Suggest exact, then partial matches.
3. Isolate payments without invoice and overpayments.
4. Prepare the reminder or question per party.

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
Suggested matches, leftovers by age, questions.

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
Repérer factures et paiements non rapprochés sur un compte de tiers.

# Données fournies
- Lignes du grand livre : {{LEDGER_LINES}}
- Date de clôture : {{CLOSING_DATE}}
- Tolérance : {{TOLERANCE}}

# Méthode
1. Regroupe par tiers et référence.
2. Propose des lettrages exacts, puis partiels.
3. Isole paiements sans facture et trop-perçus.
4. Prépare la relance ou la question par tiers.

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
Lettrages proposés, restes par ancienneté, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Suggested matches, leftovers by age, questions.

**FR.** Lettrages proposés, restes par ancienneté, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Payment of 3,200 = invoices of 1,850 and 1,350. Balance 0.

**FR.** Règlement de 3 200 = factures de 1 850 et 1 350. Reste 0.

## VALIDATION · VALIDATION

**EN.** Account balance = sum of unmatched lines.

**FR.** Solde du compte = somme des lignes non lettrées.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Matching to "clean up" an unexplained gap.
- Forgetting credit notes.

**FR**

- Lettrer pour « nettoyer » un écart inexpliqué.
- Oublier les avoirs.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An old unmatched payment deserves a call, not an entry.
>
> **FR.** Un vieux paiement non lettré vaut un appel, pas une écriture.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-029](../../04-Excel/prompts/GR-XLS-029.md) · Build an ageing report for unpaid invoices · Bâtir une balance âgée des factures impayées
- [GR-PQ-012](../../05-Power-Query/prompts/GR-PQ-012.md) · Match two lists with fuzzy matching · Rapprocher deux listes par correspondance approximative
- [GR-XLS-022](../../04-Excel/prompts/GR-XLS-022.md) · Match nearly identical names · Rapprocher des noms presque identiques

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
