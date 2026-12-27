# GR-ADV-004 · Design a simple, explainable predictive model

### Concevoir un modèle prédictif simple et explicable

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-004)

| Field | Value |
|---|---|
| **ID** | GR-ADV-004 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Predict a business outcome with a model its users understand.

**FR.** Prévoir un résultat métier avec un modèle compris par ses utilisateurs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TARGET_MEASURE}}` | Target measure | Mesure visée | Response time · Délai de réponse |
| `{{AVAILABLE_DATA}}` | Available data | Données disponibles | Sales and tickets since 2023 · Ventes et tickets depuis 2023 |
| `{{ACTION_DESCRIPTION}}` | Action taken or planned | Action menée ou prévue | Training of the Sousse branch in March · Formation de l'agence de Sousse en mars |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Predict a business outcome with a model its users understand.

# Data supplied
- Target measure: {{TARGET_MEASURE}}
- Available data: {{AVAILABLE_DATA}}
- Action taken or planned: {{ACTION_DESCRIPTION}}

# Method
1. Check that the prediction triggers a useful action.
2. Exclude data known after the event.
3. Compare a simple rule, then a model.
4. Evaluate on a future period and explain three cases.

# Rules
- No automatic unfavourable decision about a person.
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Framing, features, comparison, evaluation, monitoring plan.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es ingénieur IA appliquée qui mesure avant de déployer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Prévoir un résultat métier avec un modèle compris par ses utilisateurs.

# Données fournies
- Mesure visée : {{TARGET_MEASURE}}
- Données disponibles : {{AVAILABLE_DATA}}
- Action menée ou prévue : {{ACTION_DESCRIPTION}}

# Méthode
1. Vérifie que la prévision déclenche une action utile.
2. Exclus les données connues après l'événement.
3. Compare une règle simple, puis un modèle.
4. Évalue sur une période future et explique trois cas.

# Règles
- Aucune décision défavorable automatique envers une personne.
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cadrage, variables, comparaison, évaluation, plan de surveillance.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Framing, features, comparison, evaluation, monitoring plan.

**FR.** Cadrage, variables, comparaison, évaluation, plan de surveillance.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Rule "two late payments in three months" almost as good as the model: keep the rule.

**FR.** Règle « deux retards en trois mois » presque aussi bonne que le modèle : garder la règle.

## VALIDATION · VALIDATION

**EN.** A result too good to be true often signals data from the future.

**FR.** Un résultat trop beau indique souvent une donnée venue du futur.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Mixing past and future at random.
- Showing 95% accuracy when 95% of cases are negative.

**FR**

- Mélanger passé et futur au hasard.
- Présenter une justesse de 95 % quand 95 % des cas sont négatifs.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Give the simple rule a chance. It wins more often than people think.
>
> **FR.** Donnez sa chance à la règle simple. Elle gagne plus souvent qu'on le croit.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-006](../../08-Data-Analysis/prompts/GR-DAT-006.md) · Design an honest before-and-after test · Concevoir un test avant et après honnête
- [GR-VIZ-005](../../20-Data-Visualization/prompts/GR-VIZ-005.md) · Design an executive summary page · Dessiner une page de synthèse pour dirigeants
- [GR-XLS-076](../../04-Excel/prompts/GR-XLS-076.md) · Test an Excel model before deciding · Tester un modèle Excel avant de décider

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
