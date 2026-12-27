# GR-EXE-003 · Prepare a board meeting

### Préparer un conseil d'administration

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-003)

| Field | Value |
|---|---|
| **ID** | GR-EXE-003 |
| **CATEGORY** | Executive Management · Inform an executive |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Organise a short pack that leaves time for debate.

**FR.** Organiser un dossier court qui laisse du temps au débat.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BOARD_TOPICS}}` | Board topics | Sujets du conseil | Cash, inventory funding, hiring · Trésorerie, financement du stock, recrutement |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Organise a short pack that leaves time for debate.

# Data supplied
- Board topics: {{BOARD_TOPICS}}
- Indicator values: {{KPI_VALUES}}
- Decision needed: {{DECISION_NEEDED}}

# Method
1. Sort topics: decide, discuss, inform.
2. Give at least half the time to decisions and discussion.
3. Prepare one page per topic with the question asked.
4. Anticipate ten questions and who answers.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Timed agenda, sheets, likely questions, draft resolutions.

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
Organiser un dossier court qui laisse du temps au débat.

# Données fournies
- Sujets du conseil : {{BOARD_TOPICS}}
- Valeurs des indicateurs : {{KPI_VALUES}}
- Décision attendue : {{DECISION_NEEDED}}

# Méthode
1. Classe les sujets : décider, débattre, informer.
2. Donne au moins la moitié du temps aux décisions et débats.
3. Prépare une page par sujet avec la question posée.
4. Anticipe dix questions et qui y répond.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Ordre du jour minuté, fiches, questions probables, projets de décision.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Timed agenda, sheets, likely questions, draft resolutions.

**FR.** Ordre du jour minuté, fiches, questions probables, projets de décision.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Cash: 5 minutes of information. Inventory funding: 25 minutes of debate, one decision.

**FR.** Trésorerie : 5 minutes d'information. Financement du stock : 25 minutes de débat, une décision.

## VALIDATION · VALIDATION

**EN.** Members receive the pack a week before.

**FR.** Les membres reçoivent le dossier une semaine avant.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading slides aloud.
- Putting the hard decision last.

**FR**

- Lire les diapositives à voix haute.
- Placer la décision difficile à la fin.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Put the difficult topic second. First, people are not ready; last, they are in a hurry.
>
> **FR.** Mettez le sujet qui fâche en deuxième. En premier, on n'est pas prêt ; en dernier, on est pressé.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-003](../../01-General-AI/prompts/GR-GEN-003.md) · Prepare a useful meeting · Préparer une réunion utile
- [GR-AGT-014](../../16-AI-Agents/prompts/GR-AGT-014.md) · Meeting preparation agent · Agent de préparation de réunion
- [GR-CTL-006](../../10-Management-Control/prompts/GR-CTL-006.md) · Prepare a budget discussion · Préparer un dialogue budgétaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
