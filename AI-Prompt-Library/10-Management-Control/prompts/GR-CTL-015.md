# GR-CTL-015 · Run a sensitivity analysis

### Mener une analyse de sensibilité

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-015)

| Field | Value |
|---|---|
| **ID** | GR-CTL-015 |
| **CATEGORY** | Management Control · Steering and scenarios |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Find the assumption that really moves the result.

**FR.** Trouver l'hypothèse qui fait vraiment bouger le résultat.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_CASE}}` | Base case | Scénario de base | Sales 100,000, costs 82,000 · Ventes 100 000, coûts 82 000 |
| `{{PRICE_ASSUMPTIONS}}` | Price assumptions | Hypothèses de prix | Price 40, 5% variation · Prix 40, variation de 5 % |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find the assumption that really moves the result.

# Data supplied
- Base case: {{BASE_CASE}}
- Price assumptions: {{PRICE_ASSUMPTIONS}}
- Cost structure: {{COST_STRUCTURE}}

# Method
1. Vary each assumption alone within a realistic range.
2. Rank them by effect on the result.
3. Combine the two strongest.
4. Give each one's limit value.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ranked table, two-way grid, limit values.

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
Trouver l'hypothèse qui fait vraiment bouger le résultat.

# Données fournies
- Scénario de base : {{BASE_CASE}}
- Hypothèses de prix : {{PRICE_ASSUMPTIONS}}
- Structure des coûts : {{COST_STRUCTURE}}

# Méthode
1. Fais varier chaque hypothèse seule, dans une plage réaliste.
2. Classe-les par effet sur le résultat.
3. Combine les deux plus fortes.
4. Donne la valeur limite de chacune.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau classé, croisement à deux entrées, valeurs limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ranked table, two-way grid, limit values.

**FR.** Tableau classé, croisement à deux entrées, valeurs limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Price −2%: result −18,000. Rent +10%: −1,200. Work on price.

**FR.** Prix −2 % : résultat −18 000. Loyer +10 % : −1 200. Travaillez le prix.

## VALIDATION · VALIDATION

**EN.** With zero variation, the base case is found again.

**FR.** À variation nulle, on retrouve le cas de base.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Applying ±10% to everything, even a signed lease.
- Forgetting that two assumptions move together.

**FR**

- Appliquer ±10 % à tout, même au loyer signé.
- Oublier que deux hypothèses bougent ensemble.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Use a real range per assumption. Rent does not vary like a raw material price.
>
> **FR.** Utilisez une plage réelle par hypothèse. Un loyer ne varie pas comme un prix de matière.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-002](../../02-Prompt-Engineering/prompts/GR-ENG-002.md) · Find what is missing in a prompt · Trouver les informations manquantes d'un prompt
- [GR-GEN-012](../../01-General-AI/prompts/GR-GEN-012.md) · Run a focused PESTEL analysis · Réaliser une analyse PESTEL ciblée
- [GR-DAT-012](../../08-Data-Analysis/prompts/GR-DAT-012.md) · Review someone else's analysis · Relire l'analyse d'une autre personne

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
