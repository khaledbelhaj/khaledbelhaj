# GR-CTL-003 · Split a variance into price, volume and mix

### Décomposer un écart en prix, volume et mix

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-003)

| Field | Value |
|---|---|
| **ID** | GR-CTL-003 |
| **CATEGORY** | Management Control · Budget and variances |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Separate what comes from quantities, prices and sales composition.

**FR.** Séparer ce qui vient des quantités, des prix et de la composition des ventes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SALES_DATA}}` | Sales data | Données de ventes | order;date;customer;product;quantity;amount · commande;date;client;produit;quantité;montant |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Separate what comes from quantities, prices and sales composition.

# Data supplied
- Sales data: {{SALES_DATA}}
- Current period: {{PERIOD_CURRENT}}
- Reference period: {{PERIOD_REFERENCE}}

# Method
1. Define the formulas of the three effects and their order.
2. Compute by product then total.
3. Treat new and discontinued products separately.
4. Translate each effect into a sentence for sales.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, table, check, three sentences.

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
Séparer ce qui vient des quantités, des prix et de la composition des ventes.

# Données fournies
- Données de ventes : {{SALES_DATA}}
- Période étudiée : {{PERIOD_CURRENT}}
- Période de référence : {{PERIOD_REFERENCE}}

# Méthode
1. Définis les formules des trois effets et leur ordre.
2. Calcule par produit puis totalise.
3. Traite les produits nouveaux et arrêtés à part.
4. Traduis chaque effet en phrase pour les ventes.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, tableau, contrôle, trois phrases.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, table, check, three sentences.

**FR.** Formules, tableau, contrôle, trois phrases.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 2025 against 2024: volume +306,914, price +61,640, mix −19,629. Total: +348,925.

**FR.** 2025 contre 2024 : volume +306 914, prix +61 640, mix −19 629. Total : +348 925.

## VALIDATION · VALIDATION

**EN.** Price + volume + mix = total variance, to the cent.

**FR.** Prix + volume + mix = écart total, au centime.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Not stating the formula used.
- Keeping duplicate orders.

**FR**

- Oublier d'annoncer la formule choisie.
- Garder les commandes en double.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Several valid formulas exist. Choose one and always keep it.
>
> **FR.** Il existe plusieurs formules valables. Choisissez-en une et gardez-la toujours.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-009](../../06-DAX/prompts/GR-DAX-009.md) · Split margin change into rate and mix effects · Décomposer la marge entre effet taux et effet mix
- [GR-DAT-004](../../08-Data-Analysis/prompts/GR-DAT-004.md) · Break down a change by contribution · Décomposer une évolution par contribution
- [GR-XLS-050](../../04-Excel/prompts/GR-XLS-050.md) · Analyse sales by region and product · Analyser des ventes par région et produit

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
