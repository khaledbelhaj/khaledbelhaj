# GR-FIN-002 · Check that journal entries balance

### Contrôler l'équilibre des écritures comptables

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-002)

| Field | Value |
|---|---|
| **ID** | GR-FIN-002 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Spot entries where debit differs from credit and suggest a cause.

**FR.** Repérer les écritures où le débit diffère du crédit et proposer une cause.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{JOURNAL_LINES}}` | Journal lines | Lignes du journal | entry;date;account;debit;credit · écriture;date;compte;débit;crédit |
| `{{ACCOUNT_TYPES}}` | Accounts and their type | Comptes et leur type | 512000 Bank = asset · 512000 Banque = actif |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot entries where debit differs from credit and suggest a cause.

# Data supplied
- Journal lines: {{JOURNAL_LINES}}
- Accounts and their type: {{ACCOUNT_TYPES}}

# Method
1. Sum debit and credit per entry.
2. List gaps sorted by amount.
3. Test digit swap, missing line and wrong sign.
4. Also check accounts unexpected for the journal.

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
Table of entry, debit, credit, gap, likely cause, document to request.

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
Repérer les écritures où le débit diffère du crédit et proposer une cause.

# Données fournies
- Lignes du journal : {{JOURNAL_LINES}}
- Comptes et leur type : {{ACCOUNT_TYPES}}

# Méthode
1. Additionne débit et crédit par écriture.
2. Liste les écarts, triés par montant.
3. Teste l'inversion de chiffres, la ligne manquante et le mauvais signe.
4. Contrôle aussi les comptes inattendus pour le journal.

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
Table écriture, débit, crédit, écart, cause probable, pièce à demander.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of entry, debit, credit, gap, likely cause, document to request.

**FR.** Table écriture, débit, crédit, écart, cause probable, pièce à demander.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** E0175: gap of 45, i.e. 1,250 against 1,205. E0176: gap of 72, i.e. 3,480 against 3,408.

**FR.** E0175 : écart de 45, soit 1 250 contre 1 205. E0176 : écart de 72, soit 3 480 contre 3 408.

## VALIDATION · VALIDATION

**EN.** Total of entry gaps = journal gap.

**FR.** Total des écarts par écriture = écart du journal.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Correcting without the document.
- Stopping at a balanced total, where two errors offset.

**FR**

- Corriger sans la pièce.
- S'arrêter au total équilibré, où deux erreurs se compensent.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A balanced total proves nothing. Always go down to the entry.
>
> **FR.** Un total équilibré ne prouve rien. Descendez toujours à l'écriture.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-043](../../04-Excel/prompts/GR-XLS-043.md) · Spot unusual journal entries · Repérer des écritures atypiques
- [GR-XLS-031](../../04-Excel/prompts/GR-XLS-031.md) · Check a trial balance · Contrôler une balance comptable
- [GR-AGT-005](../../16-AI-Agents/prompts/GR-AGT-005.md) · Accounting assistant agent · Agent assistant comptable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
