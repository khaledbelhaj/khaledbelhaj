# GR-VIZ-021 · Compare two mock-ups with a scorecard

### Comparer deux maquettes avec une grille

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-021)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-021 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Choose a mock-up on shared criteria rather than taste.

**FR.** Choisir une maquette sur des critères partagés et non sur le goût.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MOCKUP_A}}` | Mock-up A | Maquette A | Three cards, one line chart, one table · Trois cartes, une courbe, un tableau |
| `{{MOCKUP_B}}` | Mock-up B | Maquette B | One wide line chart and two bar charts · Une courbe large et deux barres |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose a mock-up on shared criteria rather than taste.

# Data supplied
- Mock-up A: {{MOCKUP_A}}
- Mock-up B: {{MOCKUP_B}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Set five criteria useful to {{TARGET_AUDIENCE}} and their weight before looking.
2. Score {{MOCKUP_A}} and {{MOCKUP_B}} with evidence for each score.
3. Look for what the losing one does better.
4. Suggest the combined version.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Weighted grid, gap, recommendation, borrowings.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Choisir une maquette sur des critères partagés et non sur le goût.

# Données fournies
- Maquette A : {{MOCKUP_A}}
- Maquette B : {{MOCKUP_B}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Fixe cinq critères utiles à {{TARGET_AUDIENCE}} et leur poids avant de regarder.
2. Note {{MOCKUP_A}} et {{MOCKUP_B}} avec une preuve par note.
3. Cherche ce que la perdante fait mieux.
4. Propose la version combinée.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Grille pondérée, écart, recommandation, emprunts.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Weighted grid, gap, recommendation, borrowings.

**FR.** Grille pondérée, écart, recommandation, emprunts.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A: 7.8. B: 7.4. B shows the cause better: bring its "Three reasons" block into A.

**FR.** A : 7,8. B : 7,4. B montre mieux la cause : reprendre son bloc « Trois raisons » dans A.

## VALIDATION · VALIDATION

**EN.** Three users do the same task on each mock-up, timed.

**FR.** Trois utilisateurs réalisent la même tâche sur chaque maquette, chronométrés.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Choosing weights after seeing the scores.
- Asking only the technical team.

**FR**

- Choisir les poids après avoir vu les notes.
- Demander l'avis de la seule équipe technique.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A gap under 0.5 points is a tie. Test, do not debate.
>
> **FR.** Un écart de moins de 0,5 point est une égalité. Testez, ne débattez pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-007](../../02-Prompt-Engineering/prompts/GR-ENG-007.md) · Compare several AI answers to the same prompt · Comparer plusieurs réponses d'IA au même prompt
- [GR-GEN-015](../../01-General-AI/prompts/GR-GEN-015.md) · Compare options before a decision · Comparer des options avant une décision
- [GR-XLS-053](../../04-Excel/prompts/GR-XLS-053.md) · Compare supplier offers in Excel · Comparer des offres fournisseurs dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
