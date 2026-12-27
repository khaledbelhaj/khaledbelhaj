# GR-EXE-007 · Put a decision before a red team

### Soumettre une décision à une équipe d'opposants

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-007)

| Field | Value |
|---|---|
| **ID** | GR-EXE-007 |
| **CATEGORY** | Executive Management · Decide |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Look for flaws in a decision before announcing it.

**FR.** Chercher les failles d'une décision avant de l'annoncer.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DECISION_MADE}}` | Decision made | Décision prise | Site closing on 30 June · Fermeture du site le 30 juin |
| `{{KNOWN_FACTS}}` | Established facts | Faits établis | 27 orders, one delivered on time · 27 commandes, une livrée à l'heure |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Look for flaws in a decision before announcing it.

# Data supplied
- Decision made: {{DECISION_MADE}}
- Established facts: {{KNOWN_FACTS}}
- Stakeholders (roles): {{STAKEHOLDERS}}

# Method
1. Play three opponents: finance, customer, employee.
2. Have each write their best objection.
3. Imagine failure in a year and tell its cause.
4. Suggest three adjustments or abandonment.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Objections, failure story, adjustments, clear opinion.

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
Chercher les failles d'une décision avant de l'annoncer.

# Données fournies
- Décision prise : {{DECISION_MADE}}
- Faits établis : {{KNOWN_FACTS}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}

# Méthode
1. Joue trois opposants : financier, client, salarié.
2. Fais écrire à chacun sa meilleure objection.
3. Imagine l'échec dans un an et raconte sa cause.
4. Propose trois ajustements ou l'abandon.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Objections, récit de l'échec, ajustements, avis net.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Objections, failure story, adjustments, clear opinion.

**FR.** Objections, récit de l'échec, ajustements, avis net.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Employee: "You centralise to gain two days. We will lose five waiting."

**FR.** Salarié : « Vous centralisez pour gagner deux jours. Nous en perdrons cinq à attendre. »

## VALIDATION · VALIDATION

**EN.** One of the objections really changes the plan.

**FR.** L'une des objections change réellement le plan.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Choosing easy objections.
- Running the exercise after the announcement.

**FR**

- Choisir des objections faciles.
- Faire l'exercice après l'annonce.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If nothing changes after the exercise, it was badly run.
>
> **FR.** Si rien ne change après l'exercice, il a été mal mené.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-017](../../01-General-AI/prompts/GR-GEN-017.md) · Put an idea through tough criticism · Soumettre une idée à une critique sévère
- [GR-PBI-020](../../03-Power-BI/prompts/GR-PBI-020.md) · Diagnose a refresh failure · Diagnostiquer un échec d'actualisation
- [GR-DAT-011](../../08-Data-Analysis/prompts/GR-DAT-011.md) · Write a defensible analysis conclusion · Rédiger une conclusion d'analyse défendable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
