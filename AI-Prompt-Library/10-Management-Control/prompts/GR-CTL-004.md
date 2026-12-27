# GR-CTL-004 · Update a year-end forecast

### Mettre à jour une prévision de fin d'année

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-004)

| Field | Value |
|---|---|
| **ID** | GR-CTL-004 |
| **CATEGORY** | Management Control · Budget and variances |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Estimate year-end with actuals, trend and known events.

**FR.** Estimer l'atterrissage avec réalisé, tendance et événements connus.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{LAST_DATA_DATE}}` | Last data date | Dernière date de données | 2025-09-30 · 2025-09-30 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Estimate year-end with actuals, trend and known events.

# Data supplied
- Actual data: {{ACTUAL_DATA}}
- Budget data: {{BUDGET_DATA}}
- Known events: {{KNOWN_EVENTS}}
- Last data date: {{LAST_DATA_DATE}}

# Method
1. Separate actuals and remaining period.
2. Compare three methods: remaining budget, recent pace, last season.
3. Add {{KNOWN_EVENTS}} one by one, quantified.
4. Give a range and main assumptions.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three methods, year-end figure, range, bridge from last forecast.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es contrôleur de gestion qui relie chaque écart à une action.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Estimer l'atterrissage avec réalisé, tendance et événements connus.

# Données fournies
- Données réalisées : {{ACTUAL_DATA}}
- Données de budget : {{BUDGET_DATA}}
- Événements connus : {{KNOWN_EVENTS}}
- Dernière date de données : {{LAST_DATA_DATE}}

# Méthode
1. Sépare réalisé et reste à faire.
2. Compare trois méthodes : budget restant, rythme récent, saison passée.
3. Ajoute {{KNOWN_EVENTS}} un par un, chiffrés.
4. Donne fourchette et principales hypothèses.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois méthodes, atterrissage, fourchette, passage depuis la prévision précédente.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three methods, year-end figure, range, bridge from last forecast.

**FR.** Trois méthodes, atterrissage, fourchette, passage depuis la prévision précédente.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Remaining budget 412, recent pace 438, season 445. Kept: 440, between 425 and 450.

**FR.** Budget restant 412, rythme récent 438, saison 445. Retenu : 440, entre 425 et 450.

## VALIDATION · VALIDATION

**EN.** The bridge between old and new forecast adds up.

**FR.** Le passage entre ancienne et nouvelle prévision tombe juste.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Multiplying six months by two.
- Hiding the previous forecast.

**FR**

- Multiplier six mois par deux.
- Cacher l'ancienne prévision.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep all past forecasts. Their error is your best teacher.
>
> **FR.** Gardez toutes vos prévisions passées. Leur erreur est votre meilleur professeur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-008](../../08-Data-Analysis/prompts/GR-DAT-008.md) · Forecast a monthly series and measure the error · Prévoir une série mensuelle et mesurer l'erreur
- [GR-PQ-010](../../05-Power-Query/prompts/GR-PQ-010.md) · Generate a full dynamic calendar · Générer un calendrier dynamique complet
- [GR-SCM-006](../../14-Supply-Chain/prompts/GR-SCM-006.md) · Forecast an item's consumption · Prévoir la consommation d'un article

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
