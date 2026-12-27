# GR-EXE-005 · Write a leader's message to teams

### Écrire le message d'un dirigeant à ses équipes

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-005)

| Field | Value |
|---|---|
| **ID** | GR-EXE-005 |
| **CATEGORY** | Executive Management · Inform an executive |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Announce a decision, even a hard one, clearly and respectfully.

**FR.** Annoncer une décision, même difficile, avec clarté et respect.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DECISION_MADE}}` | Decision made | Décision prise | Site closing on 30 June · Fermeture du site le 30 juin |
| `{{KNOWN_FACTS}}` | Established facts | Faits établis | 27 orders, one delivered on time · 27 commandes, une livrée à l'heure |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Announce a decision, even a hard one, clearly and respectfully.

# Data supplied
- Decision made: {{DECISION_MADE}}
- Established facts: {{KNOWN_FACTS}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. State the decision in the first two sentences.
2. Explain the real reason without dressing it up.
3. Say what changes, for whom and when.
4. Say what is not yet known and when it will be.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
200-word message, likely questions, points to approve.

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
Annoncer une décision, même difficile, avec clarté et respect.

# Données fournies
- Décision prise : {{DECISION_MADE}}
- Faits établis : {{KNOWN_FACTS}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Dis la décision dans les deux premières phrases.
2. Explique la raison réelle, sans l'embellir.
3. Précise ce qui change, pour qui et quand.
4. Dis ce qui n'est pas encore connu et quand il le sera.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Message de 200 mots, questions probables, points à valider.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** 200-word message, likely questions, points to approve.

**FR.** Message de 200 mots, questions probables, points à valider.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "We are closing the Gabès site on 30 June. 14 people are affected. Each will be met this week."

**FR.** « Nous fermons le site de Gabès le 30 juin. 14 personnes sont concernées. Chacune sera reçue cette semaine. »

## VALIDATION · VALIDATION

**EN.** Those affected are told before everyone else.

**FR.** Les personnes concernées sont prévenues avant les autres.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Saying "transformation" for a closure.
- Promising what is not decided.

**FR**

- Parler de « transformation » pour une fermeture.
- Promettre ce qui n'est pas décidé.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Read it imagining the most affected person. Change what would hurt needlessly.
>
> **FR.** Lisez-le en imaginant la personne la plus touchée. Changez ce qui la blesserait inutilement.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-005](../../15-Microsoft-Copilot/prompts/GR-COP-005.md) · Catch up on a missed Teams meeting · Rattraper une réunion Teams manquée
- [GR-EXE-004](GR-EXE-004.md) · Analyse monthly performance · Analyser une performance mensuelle
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
