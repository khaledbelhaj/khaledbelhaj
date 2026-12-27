# GR-DAT-008 · Forecast a monthly series and measure the error

### Prévoir une série mensuelle et mesurer l'erreur

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-008)

| Field | Value |
|---|---|
| **ID** | GR-DAT-008 |
| **CATEGORY** | Data Analysis · Advanced analyses |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Produce a forecast compared with a simple method.

**FR.** Produire une prévision comparée à une méthode simple.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MONTHLY_SERIES}}` | Monthly series | Série mensuelle | 2024-01; 210,400 · 2024-01 ; 210 400 |
| `{{FORECAST_HORIZON}}` | Forecast horizon | Horizon de prévision | 3 months · 3 mois |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a forecast compared with a simple method.

# Data supplied
- Monthly series: {{MONTHLY_SERIES}}
- Forecast horizon: {{FORECAST_HORIZON}}
- Known events: {{KNOWN_EVENTS}}

# Method
1. Plot the series and spot breaks and seasonality.
2. Create the naive baseline: same month last year.
3. Test a richer method on hidden months.
4. Give the error, a range and limits.

# Rules
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Baseline, error comparison, forecast with range, caveats.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste de données prudent, qui sépare fait et hypothèse.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Produire une prévision comparée à une méthode simple.

# Données fournies
- Série mensuelle : {{MONTHLY_SERIES}}
- Horizon de prévision : {{FORECAST_HORIZON}}
- Événements connus : {{KNOWN_EVENTS}}

# Méthode
1. Trace la série et repère ruptures et saisonnalité.
2. Crée la référence naïve : même mois de l'an dernier.
3. Teste une méthode plus riche sur des mois cachés.
4. Donne l'erreur, une fourchette et les limites.

# Règles
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Référence, comparaison d'erreurs, prévision avec fourchette, réserves.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Baseline, error comparison, forecast with range, caveats.

**FR.** Référence, comparaison d'erreurs, prévision avec fourchette, réserves.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Naive: 9% average error. Seasonal method: 7%. Small gap, keep the simplest.

**FR.** Naïf : erreur moyenne 9 %. Méthode saisonnière : 7 %. L'écart est faible, garder la plus simple.

## VALIDATION · VALIDATION

**EN.** The error is measured on months never used.

**FR.** L'erreur est mesurée sur des mois jamais utilisés.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Announcing a figure without a range.
- Forecasting twelve months from fourteen months of history.

**FR**

- Annoncer un chiffre sans fourchette.
- Prévoir douze mois avec quatorze mois d'historique.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Beat the naive method first. Many models fail to.
>
> **FR.** Battez d'abord la méthode naïve. Beaucoup de modèles n'y arrivent pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-006](../../14-Supply-Chain/prompts/GR-SCM-006.md) · Forecast an item's consumption · Prévoir la consommation d'un article
- [GR-CTL-004](../../10-Management-Control/prompts/GR-CTL-004.md) · Update a year-end forecast · Mettre à jour une prévision de fin d'année
- [GR-XLS-061](../../04-Excel/prompts/GR-XLS-061.md) · Analyse a series with quartiles and outliers · Analyser une série par quartiles et valeurs extrêmes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
