# GR-FIN-013 · Write graduated customer reminders

### Rédiger une relance client graduée

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-013)

| Field | Value |
|---|---|
| **ID** | GR-FIN-013 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Write three reminders suited to the delay and the relationship.

**FR.** Écrire trois messages de relance adaptés au retard et à la relation.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OVERDUE_LINES}}` | Overdue invoices | Factures en retard | 2025-118; C007; 38 days; 7,400 · 2025-118 ; C007 ; 38 jours ; 7 400 |
| `{{CUSTOMER_PROFILE}}` | Customer profile | Profil du client | Distributor, 14 orders, customer since 2024 · Distributeur, 14 commandes, client depuis 2024 |
| `{{NEGOTIATION_LIMITS}}` | Negotiation limits | Limites de négociation | Discount of 10% at most · Remise de 10 % au plus |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write three reminders suited to the delay and the relationship.

# Data supplied
- Overdue invoices: {{OVERDUE_LINES}}
- Customer profile: {{CUSTOMER_PROFILE}}
- Negotiation limits: {{NEGOTIATION_LIMITS}}

# Method
1. Check that the invoice is due and undisputed.
2. Write three messages: reminder, firm request, last step.
3. Offer a solution within {{NEGOTIATION_LIMITS}}.
4. Prepare questions for the call.

# Rules
- No legal threat without a manager's approval.
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three short messages, calendar, call questions.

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
Écrire trois messages de relance adaptés au retard et à la relation.

# Données fournies
- Factures en retard : {{OVERDUE_LINES}}
- Profil du client : {{CUSTOMER_PROFILE}}
- Limites de négociation : {{NEGOTIATION_LIMITS}}

# Méthode
1. Vérifie que la facture est due et non contestée.
2. Écris trois messages : rappel, demande ferme, dernière étape.
3. Propose une solution dans {{NEGOTIATION_LIMITS}}.
4. Prépare les questions pour l'appel.

# Règles
- Aucune menace juridique sans validation d'un responsable.
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois messages courts, calendrier, questions d'appel.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three short messages, calendar, call questions.

**FR.** Trois messages courts, calendrier, questions d'appel.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Invoice 2025-118 fell due on 3 November. Is there anything to sort out on our side?"

**FR.** « La facture 2025-118 est arrivée à échéance le 3 novembre. Y a-t-il un point à régler de notre côté ? »

## VALIDATION · VALIDATION

**EN.** The message states number, amount, date and payment method.

**FR.** Le message cite numéro, montant, date et moyen de paiement.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "unless we are mistaken" three times.
- Chasing a disputed invoice.

**FR**

- Écrire « sauf erreur de notre part » trois fois.
- Relancer une facture en litige.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An open question often gets the real reason for the delay.
>
> **FR.** Une question ouverte obtient souvent la vraie raison du retard.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-029](../../04-Excel/prompts/GR-XLS-029.md) · Build an ageing report for unpaid invoices · Bâtir une balance âgée des factures impayées
- [GR-FIN-012](GR-FIN-012.md) · Analyse receivables by age · Analyser les créances clients par ancienneté
- [GR-PAU-002](../../18-Power-Automate/prompts/GR-PAU-002.md) · Build an approval flow · Construire un circuit d'approbation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
