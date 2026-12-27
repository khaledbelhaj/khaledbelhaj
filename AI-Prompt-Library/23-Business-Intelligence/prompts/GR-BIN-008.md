# GR-BIN-008 · Run a data community

### Animer une communauté autour des données

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-008)

| Field | Value |
|---|---|
| **ID** | GR-BIN-008 |
| **CATEGORY** | Business Intelligence · Quality and adoption |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Spread good practices and mutual help across the organisation.

**FR.** Faire circuler bonnes pratiques et entraide dans l'organisation.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{CURRENT_PRACTICES}}` | Current practices | Pratiques actuelles | Everyone keeps their own file version · Chacun garde sa version du fichier |
| `{{AVAILABLE_TIME}}` | Available time | Temps disponible | 3 hours a week · 3 heures par semaine |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spread good practices and mutual help across the organisation.

# Data supplied
- Team skills: {{TEAM_SKILLS}}
- Current practices: {{CURRENT_PRACTICES}}
- Available time: {{AVAILABLE_TIME}}

# Method
1. Spot people already active, even without a title.
2. Choose a short, regular format.
3. Plan three topics from real problems.
4. Define how to know whether it helps.

# Rules
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Light charter, calendar, first topics, signs of success.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es architecte décisionnel qui choisit la solution la plus simple.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Faire circuler bonnes pratiques et entraide dans l'organisation.

# Données fournies
- Compétences de l'équipe : {{TEAM_SKILLS}}
- Pratiques actuelles : {{CURRENT_PRACTICES}}
- Temps disponible : {{AVAILABLE_TIME}}

# Méthode
1. Repère les personnes déjà actives, même sans titre.
2. Choisis un format court et régulier.
3. Prévois trois sujets issus de problèmes réels.
4. Définis comment savoir si cela sert.

# Règles
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Charte légère, calendrier, premiers sujets, signes de réussite.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Light charter, calendar, first topics, signs of success.

**FR.** Charte légère, calendrier, premiers sujets, signes de réussite.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Thursday, 30 minutes: "my mistake of the month and how I found it".

**FR.** Jeudi, 30 minutes : « mon erreur du mois et comment je l'ai trouvée ».

## VALIDATION · VALIDATION

**EN.** Questions arrive between sessions.

**FR.** Des questions arrivent entre les séances.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Having the same person present every time.
- Requiring slides.

**FR**

- Faire présenter toujours la même personne.
- Exiger des diapositives.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start by showing your own mistake. Others will then dare.
>
> **FR.** Commencez en montrant votre propre erreur. Les autres oseront ensuite.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SAL-008](../../12-Sales-Marketing/prompts/GR-SAL-008.md) · Build a one-month content plan · Construire un plan de contenu sur un mois
- [GR-TRN-012](../../19-Training-Education/prompts/GR-TRN-012.md) · Measure the real effect of training · Mesurer l'effet réel d'une formation
- [GR-EXE-006](../../25-Executive-Management/prompts/GR-EXE-006.md) · Identify strategic risks and opportunities · Identifier risques et opportunités stratégiques

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
