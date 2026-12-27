# GR-DAX-009 · Split margin change into rate and mix effects

### Décomposer la marge entre effet taux et effet mix

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-009)

| Field | Value |
|---|---|
| **ID** | GR-DAX-009 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Explain why the margin rate moves while unit prices do not.

**FR.** Expliquer pourquoi le taux de marge bouge alors que les prix unitaires ne bougent pas.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{ANALYSIS_DIMENSION}}` | Analysis dimension | Axe d'analyse | Region · Région |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Explain why the margin rate moves while unit prices do not.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Current period: {{PERIOD_CURRENT}}
- Reference period: {{PERIOD_REFERENCE}}
- Analysis dimension: {{ANALYSIS_DIMENSION}}

# Method
1. Define the rate effect and the mix effect with their formulas.
2. Write DAX measures iterating over {{ANALYSIS_DIMENSION}} between {{PERIOD_REFERENCE}} and {{PERIOD_CURRENT}}.
3. Prove that the effects add up to the total change.
4. Write two reading sentences for a director.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, measures, reconciliation check, business reading.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Expliquer pourquoi le taux de marge bouge alors que les prix unitaires ne bougent pas.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Période étudiée : {{PERIOD_CURRENT}}
- Période de référence : {{PERIOD_REFERENCE}}
- Axe d'analyse : {{ANALYSIS_DIMENSION}}

# Méthode
1. Définis l'effet taux et l'effet mix avec leur formule.
2. Écris les mesures DAX itérant sur {{ANALYSIS_DIMENSION}} entre {{PERIOD_REFERENCE}} et {{PERIOD_CURRENT}}.
3. Prouve que la somme des effets est égale à la variation totale.
4. Rédige deux phrases de lecture pour un directeur.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, mesures, contrôle de bouclage, lecture métier.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, measures, reconciliation check, business reading.

**FR.** Formules, mesures, contrôle de bouclage, lecture métier.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Two families at 40% and 20% margin. Their weight moves from 50/50 to 40/60: the total rate falls from 30% to 28% although neither family declined.

**FR.** Deux familles à 40 % et 20 % de marge. Leur poids passe de 50/50 à 40/60 : le taux total baisse de 30 % à 28 % sans qu'aucune famille n'ait baissé.

## VALIDATION · VALIDATION

**EN.** Rate effect + mix effect = change in total rate, within rounding.

**FR.** Effet taux + effet mix = variation du taux total, à l'arrondi près.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Iterating on a grain so fine that almost nothing is comparable.
- Forgetting new or discontinued families.

**FR**

- Itérer sur un axe trop fin où presque rien n'est comparable.
- Oublier les familles nouvelles ou arrêtées.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If the mix effect dominates, do not call the buyers. Call the sales team.
>
> **FR.** Si l'effet mix domine, ne parlez pas aux acheteurs. Parlez aux commerciaux.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-003](../../10-Management-Control/prompts/GR-CTL-003.md) · Split a variance into price, volume and mix · Décomposer un écart en prix, volume et mix
- [GR-DAT-004](../../08-Data-Analysis/prompts/GR-DAT-004.md) · Break down a change by contribution · Décomposer une évolution par contribution
- [GR-XLS-040](../../04-Excel/prompts/GR-XLS-040.md) · Find a break-even point · Trouver un seuil de rentabilité

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
