# GR-EXE-009 · Assess a partner or an acquisition

### Évaluer un partenaire ou une acquisition

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-009)

| Field | Value |
|---|---|
| **ID** | GR-EXE-009 |
| **CATEGORY** | Executive Management · Decide |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Prepare the right checks before committing.

**FR.** Préparer les bonnes vérifications avant de s'engager.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORGANIZATION_CONTEXT}}` | Organisation context | Contexte de l'organisation | 160 people, three sites · 160 personnes, trois sites |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{STRATEGIC_QUESTION}}` | Strategic question | Question stratégique | How do we depend less on two customers? · Comment dépendre moins de deux clients ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prepare the right checks before committing.

# Data supplied
- Organisation context: {{ORGANIZATION_CONTEXT}}
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Strategic question: {{STRATEGIC_QUESTION}}

# Method
1. Write what must be true for the deal to make sense.
2. Turn each condition into a check.
3. Look for warning signs in the accounts supplied.
4. Prepare the document and question list.

# Rules
- Do not value a final price: lawyer, accountant and tax adviser are involved.
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Conditions, checks, signals, requests, exit points.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller de direction direct et concis.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Préparer les bonnes vérifications avant de s'engager.

# Données fournies
- Contexte de l'organisation : {{ORGANIZATION_CONTEXT}}
- États financiers : {{FINANCIAL_STATEMENTS}}
- Question stratégique : {{STRATEGIC_QUESTION}}

# Méthode
1. Écris ce qui doit être vrai pour que l'opération ait un sens.
2. Transforme chaque condition en vérification.
3. Cherche les signaux d'alerte dans les comptes fournis.
4. Prépare la liste de documents et questions.

# Règles
- N'évalue pas un prix final : avocat, expert-comptable et fiscaliste interviennent.
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Conditions, vérifications, signaux, demandes, points de sortie.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Conditions, checks, signals, requests, exit points.

**FR.** Conditions, vérifications, signaux, demandes, points de sortie.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Signal: profit 40,000, but customers paying at 59 days instead of 45 and cash cut almost threefold.

**FR.** Signal : résultat 40 000, mais clients payés à 59 jours au lieu de 45 et trésorerie divisée par presque trois.

## VALIDATION · VALIDATION

**EN.** An unmet condition really stops the process.

**FR.** Une condition non remplie arrête vraiment le processus.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Falling in love with the deal.
- Checking the accounts and forgetting key people.

**FR**

- Tomber amoureux du projet.
- Vérifier les comptes et oublier les personnes clés.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write your exit conditions before the first visit.
>
> **FR.** Écrivez vos conditions de sortie avant la première visite.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-018](../../10-Management-Control/prompts/GR-CTL-018.md) · Build an early warning system · Construire un système d'alerte précoce
- [GR-TRN-001](../../19-Training-Education/prompts/GR-TRN-001.md) · Write measurable learning objectives · Écrire des objectifs pédagogiques mesurables
- [GR-TRN-010](../../19-Training-Education/prompts/GR-TRN-010.md) · Build a personal learning path · Construire un parcours d'apprentissage personnel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
