# GR-EXE-010 · Prepare an important speech

### Préparer une prise de parole importante

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-010)

| Field | Value |
|---|---|
| **ID** | GR-EXE-010 |
| **CATEGORY** | Executive Management · Decide |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Build a five-minute talk with a single message.

**FR.** Construire une intervention de cinq minutes avec un seul message.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MAIN_IDEA}}` | Main idea | Idée principale | A correct total can hide two errors · Un total juste peut cacher deux erreurs |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{KNOWN_FACTS}}` | Established facts | Faits établis | 27 orders, one delivered on time · 27 commandes, une livrée à l'heure |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build a five-minute talk with a single message.

# Data supplied
- Main idea: {{MAIN_IDEA}}
- Target audience: {{TARGET_AUDIENCE}}
- Established facts: {{KNOWN_FACTS}}

# Method
1. Write the sentence the audience must remember.
2. Choose a true story and two figures.
3. Structure: situation, tension, answer, request.
4. Mark pauses and passages to cut.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Spoken text, timing, 90-second fallback.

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
Construire une intervention de cinq minutes avec un seul message.

# Données fournies
- Idée principale : {{MAIN_IDEA}}
- Public visé : {{TARGET_AUDIENCE}}
- Faits établis : {{KNOWN_FACTS}}

# Méthode
1. Écris la phrase que l'auditoire doit retenir.
2. Choisis une histoire vraie et deux chiffres.
3. Structure : situation, tension, réponse, demande.
4. Marque pauses et passages à couper.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Texte oral, minutage, plan de secours en 90 secondes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Spoken text, timing, 90-second fallback.

**FR.** Texte oral, minutage, plan de secours en 90 secondes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "We sell 12% more. And we have three times less money in the bank. Here is why."

**FR.** « Nous vendons 12 % de plus. Et nous avons trois fois moins d'argent en banque. Voici pourquoi. »

## VALIDATION · VALIDATION

**EN.** Someone repeats the message the next day.

**FR.** Quelqu'un répète le message le lendemain.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading a text written for the eye.
- Thanking people for a minute.

**FR**

- Lire un texte écrit pour l'œil.
- Remercier pendant une minute.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Rehearse standing and aloud, three times. The text corrects itself.
>
> **FR.** Répétez debout et à voix haute, trois fois. Le texte se corrige tout seul.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-011](../../20-Data-Visualization/prompts/GR-VIZ-011.md) · Build a story from data · Construire un récit à partir de données
- [GR-VIZ-005](../../20-Data-Visualization/prompts/GR-VIZ-005.md) · Design an executive summary page · Dessiner une page de synthèse pour dirigeants
- [GR-CTL-006](../../10-Management-Control/prompts/GR-CTL-006.md) · Prepare a budget discussion · Préparer un dialogue budgétaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
