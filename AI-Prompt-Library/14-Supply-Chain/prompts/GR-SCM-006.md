# GR-SCM-006 · Forecast an item's consumption

### Prévoir la consommation d'un article

[Supply Chain](../README.md) · [Logistique et stocks](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SCM-006)

| Field | Value |
|---|---|
| **ID** | GR-SCM-006 |
| **CATEGORY** | Supply Chain · Inventory |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Procurement, Management controller, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Choose a method suited to the item's profile and measure its error.

**FR.** Choisir une méthode adaptée au profil de l'article et mesurer son erreur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STOCK_MOVEMENTS}}` | Stock movements | Mouvements de stock | date;item;type;quantity;unit · date;article;type;quantité;unité |
| `{{FORECAST_HORIZON}}` | Forecast horizon | Horizon de prévision | 3 months · 3 mois |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a supply chain manager who checks data before formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose a method suited to the item's profile and measure its error.

# Data supplied
- Stock movements: {{STOCK_MOVEMENTS}}
- Forecast horizon: {{FORECAST_HORIZON}}
- Known events: {{KNOWN_EVENTS}}

# Method
1. Classify the profile: regular, seasonal, rare.
2. Choose a method per profile.
3. Measure error on the last three months.
4. Give a range usable for ordering.

# Rules
- State unit, period and lead time used in every calculation.
- Flag any negative stock as a data error to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Profile, method, error, forecast, ordering advice.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable logistique qui vérifie les données avant les formules.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Choisir une méthode adaptée au profil de l'article et mesurer son erreur.

# Données fournies
- Mouvements de stock : {{STOCK_MOVEMENTS}}
- Horizon de prévision : {{FORECAST_HORIZON}}
- Événements connus : {{KNOWN_EVENTS}}

# Méthode
1. Classe le profil : régulier, saisonnier, rare.
2. Choisis une méthode par profil.
3. Mesure l'erreur sur les trois derniers mois.
4. Donne une fourchette utilisable pour commander.

# Règles
- Précise unité, période et délai utilisés dans chaque calcul.
- Signale tout stock négatif comme une erreur de données à examiner.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Profil, méthode, erreur, prévision, conseil de commande.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Profile, method, error, forecast, ordering advice.

**FR.** Profil, méthode, erreur, prévision, conseil de commande.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** I014: regular monthly consumption, an average is enough. I015: irregular, plan a wide range.

**FR.** I014 : consommation mensuelle régulière, une moyenne suffit. I015 : irrégulière, prévoir une fourchette large.

## VALIDATION · VALIDATION

**EN.** The method beats a plain average of the last three months.

**FR.** La méthode bat la simple moyenne des trois derniers mois.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forecasting a rare item with a curve.
- Learning from stock-out months.

**FR**

- Prévoir l'article rare avec une courbe.
- Apprendre sur des mois en rupture.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** During a stock-out, zero sales is not zero demand. Remove those months.
>
> **FR.** Pendant une rupture, la vente nulle n'est pas une demande nulle. Retirez ces mois.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-008](../../08-Data-Analysis/prompts/GR-DAT-008.md) · Forecast a monthly series and measure the error · Prévoir une série mensuelle et mesurer l'erreur
- [GR-DAT-003](../../08-Data-Analysis/prompts/GR-DAT-003.md) · Spot outliers and interpret them · Repérer des valeurs aberrantes et les interpréter
- [GR-XLS-034](../../04-Excel/prompts/GR-XLS-034.md) · Measure how reliable a cash forecast is · Mesurer la fiabilité d'une prévision de trésorerie

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
