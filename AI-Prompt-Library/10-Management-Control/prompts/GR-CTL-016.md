# GR-CTL-016 · Set a transfer price

### Fixer un prix de cession interne

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-016)

| Field | Value |
|---|---|
| **ID** | GR-CTL-016 |
| **CATEGORY** | Management Control · Steering and scenarios |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Suggest a price between departments that does not encourage bad decisions.

**FR.** Proposer un prix entre services qui n'encourage pas de mauvaise décision.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{MARKET_FACTS}}` | Sourced market facts | Faits de marché sourcés | 2025 official study, page 14 · Étude officielle 2025, page 14 |
| `{{DEPARTMENT_NEEDS}}` | Department needs | Besoins des services | Sales: customer detail. Finance: monthly total · Ventes : détail client. Finance : total mensuel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Suggest a price between departments that does not encourage bad decisions.

# Data supplied
- Cost structure: {{COST_STRUCTURE}}
- Sourced market facts: {{MARKET_FACTS}}
- Department needs: {{DEPARTMENT_NEEDS}}

# Method
1. Describe what each department is tempted to do.
2. Compare variable cost, full cost, market price, negotiated.
3. Test each method on a real decision.
4. Suggest rule, review and arbitration.

# Rules
- Between countries or separate companies, a tax specialist must validate.
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Comparison, test decision, rule, tax points.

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
Proposer un prix entre services qui n'encourage pas de mauvaise décision.

# Données fournies
- Structure des coûts : {{COST_STRUCTURE}}
- Faits de marché sourcés : {{MARKET_FACTS}}
- Besoins des services : {{DEPARTMENT_NEEDS}}

# Méthode
1. Décris ce que chaque service est tenté de faire.
2. Compare coût variable, coût complet, prix de marché, négocié.
3. Teste chaque méthode sur une décision réelle.
4. Propose règle, révision et arbitrage.

# Règles
- Entre pays ou sociétés distinctes, un fiscaliste doit valider.
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Comparaison, décision test, règle, points fiscaux.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Comparison, test decision, rule, tax points.

**FR.** Comparaison, décision test, règle, points fiscaux.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** At full cost of 18, the department buys outside at 16, while internal variable cost is 11.

**FR.** Au coût complet de 18, le service achète dehors à 16, alors que le coût variable interne est de 11.

## VALIDATION · VALIDATION

**EN.** Sum of departmental results = company result.

**FR.** La somme des résultats des services = résultat de l'entreprise.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Rewarding inefficiency by recharging all actual cost.
- Spending more time negotiating than working.

**FR**

- Récompenser l'inefficacité en refacturant tout le coût réel.
- Passer plus de temps à négocier qu'à travailler.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Recharge at standard cost, not actual. Variances stay with whoever creates them.
>
> **FR.** Refacturez au coût standard, jamais au coût réel. Les écarts restent chez celui qui les crée.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-040](../../04-Excel/prompts/GR-XLS-040.md) · Find a break-even point · Trouver un seuil de rentabilité
- [GR-PRO-003](../../13-Procurement/prompts/GR-PRO-003.md) · Compute total cost of ownership · Calculer le coût total de possession
- [GR-PAU-008](../../18-Power-Automate/prompts/GR-PAU-008.md) · Audit a team's flows · Auditer les flux d'une équipe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
