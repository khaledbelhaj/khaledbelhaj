# GR-SAL-008 · Build a one-month content plan

### Construire un plan de contenu sur un mois

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-008)

| Field | Value |
|---|---|
| **ID** | GR-SAL-008 |
| **CATEGORY** | Sales & Marketing · Marketing and communication |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Plan regular content linked to genuine expertise.

**FR.** Planifier des contenus réguliers liés à une expertise réelle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXPERTISE_AREAS}}` | Areas of expertise | Domaines d'expertise | Power BI, management control · Power BI, contrôle de gestion |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{AVAILABLE_TIME}}` | Available time | Temps disponible | 3 hours a week · 3 heures par semaine |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Plan regular content linked to genuine expertise.

# Data supplied
- Areas of expertise: {{EXPERTISE_AREAS}}
- Target audience: {{TARGET_AUDIENCE}}
- Available time: {{AVAILABLE_TIME}}

# Method
1. List real questions asked by {{TARGET_AUDIENCE}}.
2. Cross them with {{EXPERTISE_AREAS}}.
3. Spread across formats within {{AVAILABLE_TIME}}.
4. Plan reuse of each piece.

# Rules
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Calendar: date, question, format, message, reuse, time.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller commercial honnête et orienté client.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Planifier des contenus réguliers liés à une expertise réelle.

# Données fournies
- Domaines d'expertise : {{EXPERTISE_AREAS}}
- Public visé : {{TARGET_AUDIENCE}}
- Temps disponible : {{AVAILABLE_TIME}}

# Méthode
1. Liste les questions réelles que pose {{TARGET_AUDIENCE}}.
2. Croise-les avec {{EXPERTISE_AREAS}}.
3. Répartis en formats variés selon {{AVAILABLE_TIME}}.
4. Prévois la réutilisation de chaque contenu.

# Règles
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Calendrier : date, question, format, message, réutilisation, durée.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Calendar: date, question, format, message, reuse, time.

**FR.** Calendrier : date, question, format, message, réutilisation, durée.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Week 1: "Why is my total wrong?" Short article, then three annotated screenshots.

**FR.** Semaine 1 : « Pourquoi mon total est-il faux ? » Court article, puis trois captures commentées.

## VALIDATION · VALIDATION

**EN.** Each topic answers a question really asked.

**FR.** Chaque sujet répond à une question vraiment posée.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Planning thirty posts and lasting four days.
- Talking only about yourself.

**FR**

- Prévoir trente publications et tenir quatre jours.
- Ne parler que de soi.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Two pieces a week for six months beat one heroic month.
>
> **FR.** Deux contenus par semaine pendant six mois valent mieux qu'un mois héroïque.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-BIN-008](../../23-Business-Intelligence/prompts/GR-BIN-008.md) · Run a data community · Animer une communauté autour des données
- [GR-HRM-009](../../11-Human-Resources/prompts/GR-HRM-009.md) · Build an annual training plan · Construire un plan de formation annuel
- [GR-GEN-018](../../01-General-AI/prompts/GR-GEN-018.md) · Plan a realistic working week · Planifier une semaine de travail réaliste

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
