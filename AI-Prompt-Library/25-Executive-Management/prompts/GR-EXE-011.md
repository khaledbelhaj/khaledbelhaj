# GR-EXE-011 · Link strategic goals and indicators

### Relier objectifs stratégiques et indicateurs

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-011)

| Field | Value |
|---|---|
| **ID** | GR-EXE-011 |
| **CATEGORY** | Executive Management · Decide |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Translate a strategy into a few measured goals per team.

**FR.** Traduire une stratégie en quelques objectifs mesurés par équipe.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STRATEGIC_QUESTION}}` | Strategic question | Question stratégique | How do we depend less on two customers? · Comment dépendre moins de deux clients ? |
| `{{AVAILABLE_KPIS}}` | Available indicators | Indicateurs disponibles | Sales, margin, response time · Ventes, marge, délai de réponse |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Translate a strategy into a few measured goals per team.

# Data supplied
- Strategic question: {{STRATEGIC_QUESTION}}
- Available indicators: {{AVAILABLE_KPIS}}
- Team skills: {{TEAM_SKILLS}}

# Method
1. Restate the strategy as three choices with what is excluded.
2. Write one outcome and one means per choice.
3. Check that teams can act on them.
4. Look for each measure's perverse effect.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Strategy map, indicators, perverse effects, countermeasures.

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
Traduire une stratégie en quelques objectifs mesurés par équipe.

# Données fournies
- Question stratégique : {{STRATEGIC_QUESTION}}
- Indicateurs disponibles : {{AVAILABLE_KPIS}}
- Compétences de l'équipe : {{TEAM_SKILLS}}

# Méthode
1. Reformule la stratégie en trois choix, avec ce qui est exclu.
2. Écris pour chaque choix un résultat et un moyen.
3. Vérifie que les équipes peuvent agir dessus.
4. Cherche l'effet pervers de chaque mesure.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Carte stratégique, indicateurs, effets pervers, contre-mesures.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Strategy map, indicators, perverse effects, countermeasures.

**FR.** Carte stratégique, indicateurs, effets pervers, contre-mesures.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Response time": tickets are closed too fast. Countermeasure: reopening rate.

**FR.** « Délai de réponse » : on ferme les tickets trop vite. Contre-mesure : taux de réouverture.

## VALIDATION · VALIDATION

**EN.** An employee explains their link to the strategy in one sentence.

**FR.** Un salarié explique son lien avec la stratégie en une phrase.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Cascading forty indicators.
- Setting a target before knowing the current level.

**FR**

- Décliner quarante indicateurs.
- Fixer une cible avant de connaître le niveau actuel.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask: "how would I game this indicator?" Then add the guardrail.
>
> **FR.** Demandez : « comment tricherais-je avec cet indicateur ? ». Puis ajoutez le garde-fou.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-003](../../02-Prompt-Engineering/prompts/GR-ENG-003.md) · Clarify the hidden goal of a request · Clarifier l'objectif caché d'une demande
- [GR-CTL-013](../../10-Management-Control/prompts/GR-CTL-013.md) · Design a management dashboard · Concevoir un tableau de bord de gestion
- [GR-HRM-006](../../11-Human-Resources/prompts/GR-HRM-006.md) · Build an HR dashboard · Construire un tableau de bord social

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
