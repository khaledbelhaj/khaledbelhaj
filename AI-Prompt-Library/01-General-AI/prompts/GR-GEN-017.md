# GR-GEN-017 · Put an idea through tough criticism

### Soumettre une idée à une critique sévère

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-017)

| Field | Value |
|---|---|
| **ID** | GR-GEN-017 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Discover a project's weaknesses before its opponents do.

**FR.** Découvrir les faiblesses d'un projet avant ses adversaires.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROJECT_IDEA}}` | Project idea | Idée de projet | Close in 4 days instead of 9 · Clôturer en 4 jours au lieu de 9 |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Discover a project's weaknesses before its opponents do.

# Data supplied
- Project idea: {{PROJECT_IDEA}}
- Stakeholders (roles): {{STAKEHOLDERS}}

# Method
1. Restate the idea in its strongest form.
2. Attack it from the viewpoint of each of {{STAKEHOLDERS}}.
3. Rank objections: fatal, serious, minor.
4. Say what could answer them and what would remain.

# Rules
- Do not end with compliments: give a clear opinion.
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Strong version, ranked objections, answers, opinion.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Découvrir les faiblesses d'un projet avant ses adversaires.

# Données fournies
- Idée de projet : {{PROJECT_IDEA}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}

# Méthode
1. Reformule l'idée dans sa version la plus forte.
2. Attaque-la depuis le point de vue de chaque partie de {{STAKEHOLDERS}}.
3. Classe les objections : fatale, sérieuse, mineure.
4. Dis ce qui pourrait y répondre et ce qui resterait.

# Règles
- Ne termine pas par des compliments : donne un avis net.
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Version forte, objections classées, réponses, avis.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Strong version, ranked objections, answers, opinion.

**FR.** Version forte, objections classées, réponses, avis.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Fatal objection: the project depends on a single supplier without a contract.

**FR.** Objection fatale : le projet dépend d'un fournisseur unique sans contrat.

## VALIDATION · VALIDATION

**EN.** Show the first three objections to a real person.

**FR.** Présentez les trois premières objections à une personne réelle.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking "what do you think?".
- Taking offence and stopping the exercise.

**FR**

- Demander « qu'en penses-tu ? ».
- Se vexer et arrêter l'exercice.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** By default AI is kind. Ask explicitly for the opposite.
>
> **FR.** Par défaut, l'IA est aimable. Demandez explicitement l'inverse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-007](../../25-Executive-Management/prompts/GR-EXE-007.md) · Put a decision before a red team · Soumettre une décision à une équipe d'opposants
- [GR-SAL-006](../../12-Sales-Marketing/prompts/GR-SAL-006.md) · Answer price objections · Répondre aux objections sur le prix
- [GR-SAL-007](../../12-Sales-Marketing/prompts/GR-SAL-007.md) · Write a useful LinkedIn post · Écrire une publication LinkedIn utile

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
