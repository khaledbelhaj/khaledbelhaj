# GR-PUB-006 · Evaluate a public service with data

### Évaluer un service public avec des données

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-006)

| Field | Value |
|---|---|
| **ID** | GR-PUB-006 |
| **CATEGORY** | Public Sector · Steer and account |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Measure a service's access, delay, quality and fairness.

**FR.** Mesurer accès, délai, qualité et équité d'un service.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SERVICE_DATA}}` | Service data | Données du service | request;town;delay;outcome · demande;commune;délai;issue |
| `{{AFFECTED_PEOPLE}}` | People affected | Personnes concernées | Users without internet access · Usagers sans accès internet |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure a service's access, delay, quality and fairness.

# Data supplied
- Service data: {{SERVICE_DATA}}
- People affected: {{AFFECTED_PEOPLE}}
- Threshold: {{THRESHOLD}}

# Method
1. Choose one indicator per dimension.
2. Compare areas and groups as rates.
3. Look for who is missing from the data.
4. Suggest two improvements and how to measure them.

# Rules
- No result about a group under {{THRESHOLD}} people.
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table, gaps, missing groups, improvements.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es agent public expérimenté, neutre et clair.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Mesurer accès, délai, qualité et équité d'un service.

# Données fournies
- Données du service : {{SERVICE_DATA}}
- Personnes concernées : {{AFFECTED_PEOPLE}}
- Seuil : {{THRESHOLD}}

# Méthode
1. Choisis un indicateur par dimension.
2. Compare territoires et publics en taux.
3. Cherche qui n'apparaît pas dans les données.
4. Propose deux améliorations et leur mesure.

# Règles
- Aucun résultat sur un groupe de moins de {{THRESHOLD}} personnes.
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau, écarts, publics absents, améliorations.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table, gaps, missing groups, improvements.

**FR.** Tableau, écarts, publics absents, améliorations.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Median delay of 12 days, but 31 in two towns without a desk.

**FR.** Délai médian de 12 jours, mais 31 dans deux communes sans guichet.

## VALIDATION · VALIDATION

**EN.** Compare with calls or field visits.

**FR.** Comparez avec des appels ou visites de terrain.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Measuring only those who completed the procedure.
- Publishing a county average.

**FR**

- Mesurer seulement ceux qui ont réussi la démarche.
- Publier une moyenne départementale.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look for the missing. Those who give up do not fill in the survey.
>
> **FR.** Cherchez les absents. Ceux qui abandonnent ne remplissent pas l'enquête.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-BIN-005](../../23-Business-Intelligence/prompts/GR-BIN-005.md) · Build a data quality plan · Construire un plan de qualité des données
- [GR-GOV-007](../../21-AI-Governance/prompts/GR-GOV-007.md) · Look for bias in an AI result · Rechercher des biais dans un résultat d'IA
- [GR-BIN-002](../../23-Business-Intelligence/prompts/GR-BIN-002.md) · Create a shared indicator glossary · Créer un glossaire d'indicateurs partagé

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
