# GR-FIN-020 · Prepare a file for the auditor

### Préparer un dossier pour l'auditeur

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-020)

| Field | Value |
|---|---|
| **ID** | GR-FIN-020 |
| **CATEGORY** | Finance & Accounting · Reporting and preparation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Gather evidence and explanations before the auditor asks.

**FR.** Réunir preuves et explications avant les demandes de l'auditeur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRIAL_BALANCE}}` | Trial balance | Balance comptable | account;label;debit;credit · compte;libellé;débit;crédit |
| `{{MATERIALITY}}` | Materiality | Seuil de signification | 5,000 or 5% · 5 000 ou 5 % |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Gather evidence and explanations before the auditor asks.

# Data supplied
- Trial balance: {{TRIAL_BALANCE}}
- Materiality: {{MATERIALITY}}
- Known issues: {{KNOWN_ISSUES}}

# Method
1. List significant accounts and their change.
2. Match each balance with support.
3. Prepare a note per judgement or estimate.
4. Flag weak points yourself.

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
Table of account, support, owner, status; notes; weak points.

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
Réunir preuves et explications avant les demandes de l'auditeur.

# Données fournies
- Balance comptable : {{TRIAL_BALANCE}}
- Seuil de signification : {{MATERIALITY}}
- Problèmes connus : {{KNOWN_ISSUES}}

# Méthode
1. Liste les comptes significatifs et leur variation.
2. Associe chaque solde à une justification.
3. Prépare une note par jugement ou estimation.
4. Signale les points faibles soi-même.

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
Table compte, justificatif, responsable, état ; notes ; points faibles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of account, support, owner, status; notes; weak points.

**FR.** Table compte, justificatif, responsable, état ; notes ; points faibles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Receivables 371,000: aged balance, 10 confirmations, note on C007.

**FR.** Clients 371 000 : balance âgée, 10 confirmations, note sur C007.

## VALIDATION · VALIDATION

**EN.** An outsider finds each document in two minutes.

**FR.** Une personne extérieure retrouve chaque pièce en deux minutes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Waiting for the auditor's list.
- Hiding a known error.

**FR**

- Attendre la liste de l'auditeur.
- Cacher une erreur connue.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Announce your three weaknesses first. The rest of the audit changes tone.
>
> **FR.** Annoncez vos trois faiblesses en premier. Le reste de la mission change de ton.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-003](../../16-AI-Agents/prompts/GR-AGT-003.md) · Excel auditor agent · Agent auditeur de classeurs Excel
- [GR-TRN-009](../../19-Training-Education/prompts/GR-TRN-009.md) · Prepare for a job interview · Préparer un entretien d'embauche
- [GR-XLS-032](../../04-Excel/prompts/GR-XLS-032.md) · Prepare balance sheet schedules · Préparer les tableaux du bilan

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
