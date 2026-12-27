# GR-CTL-013 · Design a management dashboard

### Concevoir un tableau de bord de gestion

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-013)

| Field | Value |
|---|---|
| **ID** | GR-CTL-013 |
| **CATEGORY** | Management Control · Steering and scenarios |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Choose few indicators linked to the manager's decisions.

**FR.** Choisir peu d'indicateurs, reliés aux décisions du responsable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DECISION_LIST}}` | Decisions to inform | Décisions à éclairer | Hire, change supplier · Recruter, changer de fournisseur |
| `{{AVAILABLE_KPIS}}` | Available indicators | Indicateurs disponibles | Sales, margin, response time · Ventes, marge, délai de réponse |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose few indicators linked to the manager's decisions.

# Data supplied
- Decisions to inform: {{DECISION_LIST}}
- Available indicators: {{AVAILABLE_KPIS}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Start from decisions, not data.
2. Match one result and one leading indicator.
3. Define calculation, target, threshold, owner.
4. Remove whatever triggers nothing.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Eight indicators at most, definition sheet, mock-up, rhythm.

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
Choisir peu d'indicateurs, reliés aux décisions du responsable.

# Données fournies
- Décisions à éclairer : {{DECISION_LIST}}
- Indicateurs disponibles : {{AVAILABLE_KPIS}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Pars des décisions, pas des données.
2. Associe un indicateur de résultat et un d'alerte.
3. Définis calcul, cible, seuil, responsable.
4. Supprime ce qui ne déclenche rien.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Huit indicateurs au plus, fiche de définition, maquette, rythme.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Eight indicators at most, definition sheet, mock-up, rhythm.

**FR.** Huit indicateurs au plus, fiche de définition, maquette, rythme.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Decision: hire or not. Result: response time. Leading: pending requests per person.

**FR.** Décision : embaucher ou non. Résultat : délai de réponse. Alerte : demandes en attente par personne.

## VALIDATION · VALIDATION

**EN.** For each indicator: "if it turns red, what do we do?".

**FR.** Pour chaque indicateur : « s'il passe au rouge, que fait-on ? ».

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing everything measurable.
- Copying another company's indicators.

**FR**

- Afficher tout ce qui est mesurable.
- Copier les indicateurs d'une autre entreprise.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An indicator without an action is decoration.
>
> **FR.** Un indicateur sans action associée est une décoration.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-006](../../11-Human-Resources/prompts/GR-HRM-006.md) · Build an HR dashboard · Construire un tableau de bord social
- [GR-VIZ-002](../../20-Data-Visualization/prompts/GR-VIZ-002.md) · Design a dashboard for one specific meeting · Concevoir un tableau de bord pour une réunion précise
- [GR-XPB-039](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-039.md) · Migrate an HR dashboard from Excel to Power BI · Migrer un tableau de bord RH d'Excel vers Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
