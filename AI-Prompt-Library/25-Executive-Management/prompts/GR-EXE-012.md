# GR-EXE-012 · Keep a decision log

### Tenir un journal de décisions

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-012)

| Field | Value |
|---|---|
| **ID** | GR-EXE-012 |
| **CATEGORY** | Executive Management · Decide |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Keep a record of decisions, reasons and review conditions.

**FR.** Garder la trace des décisions, raisons et conditions de révision.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DECISION_MADE}}` | Decision made | Décision prise | Site closing on 30 June · Fermeture du site le 30 juin |
| `{{OPTION_LIST}}` | Options considered | Options envisagées | Rent, buy, wait · Louer, acheter, attendre |
| `{{KNOWN_FACTS}}` | Established facts | Faits établis | 27 orders, one delivered on time · 27 commandes, une livrée à l'heure |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Keep a record of decisions, reasons and review conditions.

# Data supplied
- Decision made: {{DECISION_MADE}}
- Options considered: {{OPTION_LIST}}
- Established facts: {{KNOWN_FACTS}}

# Method
1. Record decision, date, author and question asked.
2. Summarise discarded options and why.
3. Write the expected result and check date.
4. Add the signal that forces reopening the topic.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Half-page sheet, blank template, list of upcoming reviews.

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
Garder la trace des décisions, raisons et conditions de révision.

# Données fournies
- Décision prise : {{DECISION_MADE}}
- Options envisagées : {{OPTION_LIST}}
- Faits établis : {{KNOWN_FACTS}}

# Méthode
1. Note décision, date, auteur et question posée.
2. Résume options écartées et pourquoi.
3. Écris le résultat attendu et sa date de vérification.
4. Ajoute le signal qui oblige à rouvrir le sujet.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'une demi-page, modèle vierge, liste des révisions à venir.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Half-page sheet, blank template, list of upcoming reviews.

**FR.** Fiche d'une demi-page, modèle vierge, liste des révisions à venir.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Expected: collection period of 50 days in June. Reopen if C007 exceeds 30,000 overdue."

**FR.** « Attendu : délai clients à 50 jours en juin. À rouvrir si C007 dépasse 30 000 de retard. »

## VALIDATION · VALIDATION

**EN.** Six months later, people still know why.

**FR.** Six mois plus tard, on sait encore pourquoi.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Judging a decision only by its outcome.
- Rewriting reasons afterwards.

**FR**

- Juger une décision sur son seul résultat.
- Réécrire les raisons après coup.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A good decision can turn out badly. The log stops you learning the wrong lesson.
>
> **FR.** Une bonne décision peut mal tourner. Le journal vous évite d'apprendre la mauvaise leçon.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ADV-008](../../27-Advanced-Use-Cases/prompts/GR-ADV-008.md) · Combine several sources to investigate a gap · Combiner plusieurs sources pour enquêter sur un écart
- [GR-XPB-011](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-011.md) · Generate migration documentation · Générer la documentation d'une migration
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
