# GR-XPB-020 · Move Excel parameters to Power BI

### Déplacer des paramètres Excel vers des paramètres Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-020)

| Field | Value |
|---|---|
| **ID** | GR-XPB-020 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Reproduce an assumption cell that users can change.

**FR.** Reproduire une cellule d'hypothèse que l'utilisateur peut modifier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SCENARIO_ASSUMPTIONS}}` | Scenario assumptions | Hypothèses de scénarios | Cautious −5%, central 0, high +4% · Prudent −5 %, central 0, haut +4 % |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Reproduce an assumption cell that users can change.

# Data supplied
- Scenario assumptions: {{SCENARIO_ASSUMPTIONS}}
- Base measure: {{BASE_MEASURE}}

# Method
1. Sort assumptions: fixed, adjustable when reading, input to store.
2. Create the numeric parameter for adjustable ones.
3. Write the simulated measure.
4. Suggest a solution for values to store.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table, parameter, measure, limits.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Reproduire une cellule d'hypothèse que l'utilisateur peut modifier.

# Données fournies
- Hypothèses de scénarios : {{SCENARIO_ASSUMPTIONS}}
- Mesure de base : {{BASE_MEASURE}}

# Méthode
1. Classe les hypothèses : fixe, réglable en lecture, saisie à conserver.
2. Crée le paramètre numérique pour les réglables.
3. Écris la mesure simulée.
4. Propose une solution pour les valeurs à enregistrer.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau, paramètre, mesure, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table, parameter, measure, limits.

**FR.** Tableau, paramètre, mesure, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Simulated Sales = [Sales] * (1 + SELECTEDVALUE('Price Change'[Price Change], 0))`

**FR.** `Simulated Sales = [Sales] * (1 + SELECTEDVALUE('Price Change'[Price Change], 0))`

## VALIDATION · VALIDATION

**EN.** At 0%, the simulated value equals the real one.

**FR.** À 0 %, la valeur simulée égale la valeur réelle.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Thinking the slider saves a choice for others.
- Forgetting the effect of price on volume.

**FR**

- Croire que le curseur enregistre un choix pour les autres.
- Oublier l'effet du prix sur le volume.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Always show the assumption next to the simulated result. A screenshot travels without its slider.
>
> **FR.** Affichez toujours l'hypothèse à côté du résultat simulé. Une capture d'écran voyage sans son curseur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-018](../../06-DAX/prompts/GR-DAX-018.md) · Use field parameters · Exploiter les paramètres de champs
- [GR-XPB-001](GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-PQ-013](../../05-Power-Query/prompts/GR-PQ-013.md) · Parameterise sources to move from test to production · Paramétrer les sources pour passer de test à production

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
