# GR-CTL-018 · Build an early warning system

### Construire un système d'alerte précoce

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-018)

| Field | Value |
|---|---|
| **ID** | GR-CTL-018 |
| **CATEGORY** | Management Control · Steering and scenarios |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Detect a drift before month-end.

**FR.** Détecter une dérive avant la clôture du mois.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{AVAILABLE_KPIS}}` | Available indicators | Indicateurs disponibles | Sales, margin, response time · Ventes, marge, délai de réponse |
| `{{THRESHOLD_TABLE}}` | Threshold table | Table des seuils | Green ≥ 95%, amber ≥ 90%, red below · Vert ≥ 95 %, orange ≥ 90 %, rouge en dessous |
| `{{DECISION_LIST}}` | Decisions to inform | Décisions à éclairer | Hire, change supplier · Recruter, changer de fournisseur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Detect a drift before month-end.

# Data supplied
- Available indicators: {{AVAILABLE_KPIS}}
- Threshold table: {{THRESHOLD_TABLE}}
- Decisions to inform: {{DECISION_LIST}}

# Method
1. Look for signals that precede the result.
2. Set a threshold from history.
3. Test how many false alarms would have rung.
4. Attach an owner and an action to each alert.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of signal, threshold, back-test, action.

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
Détecter une dérive avant la clôture du mois.

# Données fournies
- Indicateurs disponibles : {{AVAILABLE_KPIS}}
- Table des seuils : {{THRESHOLD_TABLE}}
- Décisions à éclairer : {{DECISION_LIST}}

# Méthode
1. Cherche les signaux qui précèdent le résultat.
2. Fixe un seuil à partir de l'historique.
3. Teste combien de fausses alertes auraient sonné.
4. Associe chaque alerte à un responsable et une action.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table signal, seuil, essai sur l'historique, action.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of signal, threshold, back-test, action.

**FR.** Table signal, seuil, essai sur l'historique, action.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Weekly orders below 80% of average two weeks running: 3 alerts in two years, 2 justified.

**FR.** Commandes hebdomadaires sous 80 % de la moyenne deux semaines de suite : 3 alertes en deux ans, 2 justifiées.

## VALIDATION · VALIDATION

**EN.** The back-test covers months not used to set the threshold.

**FR.** L'essai porte sur des mois non utilisés pour fixer le seuil.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating forty alerts.
- Setting a round threshold without history.

**FR**

- Créer quarante alertes.
- Fixer un seuil rond sans historique.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Three alerts taken seriously beat forty ignored ones.
>
> **FR.** Trois alertes prises au sérieux valent mieux que quarante ignorées.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-009](../../25-Executive-Management/prompts/GR-EXE-009.md) · Assess a partner or an acquisition · Évaluer un partenaire ou une acquisition
- [GR-PBI-025](../../03-Power-BI/prompts/GR-PBI-025.md) · Check a report before go-live · Vérifier un rapport avant la mise en production
- [GR-ENG-017](../../02-Prompt-Engineering/prompts/GR-ENG-017.md) · Write lasting system instructions · Écrire des instructions système durables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
