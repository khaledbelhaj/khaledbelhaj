# GR-CTL-006 · Prepare a budget discussion

### Préparer un dialogue budgétaire

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-006)

| Field | Value |
|---|---|
| **ID** | GR-CTL-006 |
| **CATEGORY** | Management Control · Budget and variances |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Arrive at a budget meeting with questions, room and trade-offs.

**FR.** Arriver à une réunion budgétaire avec questions, marges et compromis.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUDGET_REQUEST}}` | Budget request | Demande budgétaire | Advertising: 80,000, +12% · Publicité : 80 000, +12 % |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{AVAILABLE_BUDGET}}` | Available budget | Budget disponible | 18 000 · 18 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Arrive at a budget meeting with questions, room and trade-offs.

# Data supplied
- Budget request: {{BUDGET_REQUEST}}
- Actual data: {{ACTUAL_DATA}}
- Available budget: {{AVAILABLE_BUDGET}}

# Method
1. Compare request, actuals and activity.
2. Sort: mandatory, useful, comfort.
3. Prepare three open questions per important line.
4. Offer two scenarios with consequences.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet per item, questions, scenarios, limits.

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
Arriver à une réunion budgétaire avec questions, marges et compromis.

# Données fournies
- Demande budgétaire : {{BUDGET_REQUEST}}
- Données réalisées : {{ACTUAL_DATA}}
- Budget disponible : {{AVAILABLE_BUDGET}}

# Méthode
1. Compare demande, réalisé et activité.
2. Classe : obligatoire, utile, confort.
3. Prépare trois questions ouvertes par ligne importante.
4. Propose deux scénarios avec conséquences.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche par poste, questions, scénarios, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet per item, questions, scenarios, limits.

**FR.** Fiche par poste, questions, scénarios, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "What happens if we fund half? What do you deliver then?"

**FR.** « Que se passe-t-il si nous finançons la moitié ? Que livrez-vous alors ? »

## VALIDATION · VALIDATION

**EN.** The manager recognises their activity figures.

**FR.** Le responsable reconnaît ses chiffres d'activité.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Cutting 10% everywhere.
- Arriving without knowing the department's activity.

**FR**

- Couper 10 % partout.
- Arriver sans connaître l'activité du service.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Negotiate results, not lines.
>
> **FR.** Négociez des résultats, pas des lignes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SAL-002](../../12-Sales-Marketing/prompts/GR-SAL-002.md) · Prepare a customer meeting · Préparer un rendez-vous client
- [GR-EXE-003](../../25-Executive-Management/prompts/GR-EXE-003.md) · Prepare a board meeting · Préparer un conseil d'administration
- [GR-GEN-003](../../01-General-AI/prompts/GR-GEN-003.md) · Prepare a useful meeting · Préparer une réunion utile

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
