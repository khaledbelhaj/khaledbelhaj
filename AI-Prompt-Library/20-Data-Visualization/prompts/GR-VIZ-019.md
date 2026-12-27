# GR-VIZ-019 · Visualise forecast uncertainty

### Visualiser l'incertitude d'une prévision

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-019)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-019 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Show a forecast with its margin of error without passing it off as certain.

**FR.** Montrer une prévision avec sa marge d'erreur, sans la faire passer pour une certitude.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FORECAST_VALUES}}` | Forecast values | Valeurs prévues | April 5,200, May 4,900 · Avril 5 200, mai 4 900 |
| `{{PAST_ERRORS}}` | Past errors | Erreurs passées | Rate typed as 19 instead of 0.19 · Taux saisi en 19 au lieu de 0,19 |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show a forecast with its margin of error without passing it off as certain.

# Data supplied
- Forecast values: {{FORECAST_VALUES}}
- Past errors: {{PAST_ERRORS}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Derive a realistic interval around {{FORECAST_VALUES}} from {{PAST_ERRORS}}.
2. Choose the form: band, scenarios or text range, depending on {{TARGET_AUDIENCE}}.
3. Write the reading sentence without statistical jargon.
4. Mark the limit between actual and forecast.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Visual settings, table of low, central, high, reading sentence.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Montrer une prévision avec sa marge d'erreur, sans la faire passer pour une certitude.

# Données fournies
- Valeurs prévues : {{FORECAST_VALUES}}
- Erreurs passées : {{PAST_ERRORS}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Déduis de {{PAST_ERRORS}} un intervalle réaliste autour de {{FORECAST_VALUES}}.
2. Choisis la forme : bande, scénarios ou plage en texte, selon {{TARGET_AUDIENCE}}.
3. Écris la phrase de lecture sans jargon statistique.
4. Marque la limite entre réalisé et prévu.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Réglages du visuel, tableau bas, central, haut, phrase de lecture.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Visual settings, table of low, central, high, reading sentence.

**FR.** Réglages du visuel, tableau bas, central, haut, phrase de lecture.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Forecast 270, past errors of 8%: "between 248 and 292, most likely 270".

**FR.** Prévision 270, erreurs passées de 8 % : « entre 248 et 292, le plus probable étant 270 ».

## VALIDATION · VALIDATION

**EN.** Check how many past months would have fallen inside the band.

**FR.** Vérifiez combien de mois passés seraient tombés dans la bande.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing 270.37.
- Using the same solid line for actual and forecast.

**FR**

- Afficher 270,37.
- Utiliser le même trait plein pour le réalisé et le prévu.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Round forecasts. False precision costs more trust than being wrong.
>
> **FR.** Arrondissez les prévisions. La fausse précision coûte plus de confiance que l'erreur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-034](../../04-Excel/prompts/GR-XLS-034.md) · Measure how reliable a cash forecast is · Mesurer la fiabilité d'une prévision de trésorerie
- [GR-DAT-008](../../08-Data-Analysis/prompts/GR-DAT-008.md) · Forecast a monthly series and measure the error · Prévoir une série mensuelle et mesurer l'erreur
- [GR-SCM-006](../../14-Supply-Chain/prompts/GR-SCM-006.md) · Forecast an item's consumption · Prévoir la consommation d'un article

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
