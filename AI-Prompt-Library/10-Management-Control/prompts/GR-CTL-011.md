# GR-CTL-011 · Work out full cost by activity

### Chiffrer un coût complet par activité

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-011)

| Field | Value |
|---|---|
| **ID** | GR-CTL-011 |
| **CATEGORY** | Management Control · Costs and profitability |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Estimate a service's real cost from the activities it uses.

**FR.** Estimer le coût réel d'un service à partir des activités qu'il consomme.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Estimate a service's real cost from the activities it uses.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Cost structure: {{COST_STRUCTURE}}
- Data volume: {{DATA_VOLUME}}

# Method
1. List activities and their trigger.
2. Assign resources to activities with estimated time.
3. Compute cost per trigger.
4. Compare two cases: simple and complicated.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of activity, driver, volume, unit cost; two cases.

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
Estimer le coût réel d'un service à partir des activités qu'il consomme.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Structure des coûts : {{COST_STRUCTURE}}
- Volume de données : {{DATA_VOLUME}}

# Méthode
1. Liste les activités et leur facteur de déclenchement.
2. Attribue les ressources aux activités avec un temps estimé.
3. Calcule le coût par déclenchement.
4. Compare deux cas : simple et compliqué.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table activité, facteur, volume, coût unitaire ; deux cas.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of activity, driver, volume, unit cost; two cases.

**FR.** Table activité, facteur, volume, coût unitaire ; deux cas.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Processing an order costs 14 whatever its size. A 30 order loses money.

**FR.** Traiter une commande coûte 14, quelle que soit sa taille. Une commande de 30 perd de l'argent.

## VALIDATION · VALIDATION

**EN.** Total assigned = department resources.

**FR.** Total attribué = ressources du service.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Measuring fifty activities.
- Asking for times without observing.

**FR**

- Mesurer cinquante activités.
- Demander les temps sans observer.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Eight activities are enough to change a decision.
>
> **FR.** Huit activités suffisent pour changer une décision.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-008](GR-CTL-008.md) · Measure the productivity of an activity · Mesurer la productivité d'une activité
- [GR-AGT-024](../../16-AI-Agents/prompts/GR-AGT-024.md) · Estimate an agent's cost and value · Estimer le coût et la valeur d'un agent
- [GR-PRO-003](../../13-Procurement/prompts/GR-PRO-003.md) · Compute total cost of ownership · Calculer le coût total de possession

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
