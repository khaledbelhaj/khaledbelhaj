# GR-CTL-017 · Track a savings plan

### Suivre un plan d'économies

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-017)

| Field | Value |
|---|---|
| **ID** | GR-CTL-017 |
| **CATEGORY** | Management Control · Steering and scenarios |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Check that announced savings really exist in the accounts.

**FR.** Vérifier que des économies annoncées existent vraiment dans les comptes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAVINGS_LIST}}` | Announced savings | Économies annoncées | Training −39,240 · Formation −39 240 |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Check that announced savings really exist in the accounts.

# Data supplied
- Announced savings: {{SAVINGS_LIST}}
- Actual data: {{ACTUAL_DATA}}
- Reference period: {{PERIOD_REFERENCE}}

# Method
1. Define the baseline and what counts as saving.
2. Separate price cut, lower activity and postponement.
3. Link each action to an accounting line.
4. Classify: achieved, partial, invisible.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of action, announced, observed, evidence, status.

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
Vérifier que des économies annoncées existent vraiment dans les comptes.

# Données fournies
- Économies annoncées : {{SAVINGS_LIST}}
- Données réalisées : {{ACTUAL_DATA}}
- Période de référence : {{PERIOD_REFERENCE}}

# Méthode
1. Définis la référence et ce qui compte comme économie.
2. Sépare baisse de prix, d'activité et report.
3. Rapproche chaque action d'une ligne comptable.
4. Classe : réalisée, partielle, invisible.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table action, annoncé, constaté, preuve, statut.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of action, announced, observed, evidence, status.

**FR.** Table action, annoncé, constaté, preuve, statut.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Training: −39,240. It is a postponement, not a saving: the need remains.

**FR.** Formation : −39 240. C'est un report, pas une économie : le besoin reste.

## VALIDATION · VALIDATION

**EN.** The observed total appears in the result.

**FR.** Le total constaté se retrouve dans le résultat.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting a saving twice in two departments.
- Calling a delayed hire a saving.

**FR**

- Compter deux fois une économie dans deux services.
- Appeler économie une embauche retardée.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A saving that does not show in the accounts is an opinion.
>
> **FR.** Une économie qui ne se voit pas dans les comptes est une opinion.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-009](../../14-Supply-Chain/prompts/GR-SCM-009.md) · Cut logistics costs without hurting service · Réduire les coûts logistiques sans dégrader le service
- [GR-AGT-021](../../16-AI-Agents/prompts/GR-AGT-021.md) · Define the handover to a human · Définir le relais vers un humain
- [GR-XLS-049](../../04-Excel/prompts/GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
