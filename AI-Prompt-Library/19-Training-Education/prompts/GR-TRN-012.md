# GR-TRN-012 · Measure the real effect of training

### Mesurer l'effet réel d'une formation

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-012)

| Field | Value |
|---|---|
| **ID** | GR-TRN-012 |
| **CATEGORY** | Training & Education · Run, assess, support |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Know whether training changed practices, not only pleased.

**FR.** Savoir si la formation a changé les pratiques, pas seulement plu.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LEARNING_OBJECTIVES}}` | Learning objectives | Objectifs pédagogiques | Build a pivot table in 10 minutes · Construire un tableau croisé en 10 minutes |
| `{{TRAINING_DATA}}` | Aggregated training results | Résultats de formation agrégés | session;attendees;score before;score after · session;présents;score avant;score après |
| `{{AVAILABLE_KPIS}}` | Available indicators | Indicateurs disponibles | Sales, margin, response time · Ventes, marge, délai de réponse |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know whether training changed practices, not only pleased.

# Data supplied
- Learning objectives: {{LEARNING_OBJECTIVES}}
- Aggregated training results: {{TRAINING_DATA}}
- Available indicators: {{AVAILABLE_KPIS}}

# Method
1. Separate satisfaction, learning, use at work and result.
2. Choose one simple measure per level.
3. Plan measures before, right after and at 60 days.
4. Say what cannot be credited to training.

# Rules
- Show group results, never individual ones, without consent.
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Measurement plan, short questionnaires, careful reading.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es formateur certifié qui fait pratiquer avant d'expliquer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Savoir si la formation a changé les pratiques, pas seulement plu.

# Données fournies
- Objectifs pédagogiques : {{LEARNING_OBJECTIVES}}
- Résultats de formation agrégés : {{TRAINING_DATA}}
- Indicateurs disponibles : {{AVAILABLE_KPIS}}

# Méthode
1. Sépare satisfaction, acquis, usage au travail et résultat.
2. Choisis une mesure simple par niveau.
3. Prévois mesure avant, juste après et à 60 jours.
4. Dis ce qui ne peut pas être attribué à la formation.

# Règles
- Présente des résultats de groupe, jamais individuels, sans accord.
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan de mesure, questionnaires courts, lecture prudente.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Measurement plan, short questionnaires, careful reading.

**FR.** Plan de mesure, questionnaires courts, lecture prudente.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Satisfaction 4.6 out of 5. At 60 days, 5 of 12 participants use the method: rethink follow-up.

**FR.** Satisfaction 4,6 sur 5. À 60 jours, 5 participants sur 12 utilisent la méthode : revoir le suivi.

## VALIDATION · VALIDATION

**EN.** The 60-day measure is in the calendar before training.

**FR.** La mesure à 60 jours est dans l'agenda avant la formation.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stopping at the satisfaction sheet.
- Announcing an unproven financial return.

**FR**

- S'arrêter à la feuille de satisfaction.
- Annoncer un retour financier non démontré.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Call three participants two months later. You will learn more than from any survey.
>
> **FR.** Appelez trois participants deux mois après. Vous apprendrez plus que de tout questionnaire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-009](../../11-Human-Resources/prompts/GR-HRM-009.md) · Build an annual training plan · Construire un plan de formation annuel
- [GR-TRN-001](GR-TRN-001.md) · Write measurable learning objectives · Écrire des objectifs pédagogiques mesurables
- [GR-DAX-029](../../06-DAX/prompts/GR-DAX-029.md) · Generate a DAX answer key for training · Générer un corrigé DAX pour une formation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
