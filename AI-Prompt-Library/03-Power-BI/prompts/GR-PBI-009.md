# GR-PBI-009 · Decide on a composite model

### Décider d'un modèle composite

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-009)

| Field | Value |
|---|---|
| **ID** | GR-PBI-009 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Choose between Import, DirectQuery, Dual and Direct Lake based on real needs.

**FR.** Choisir entre Import, DirectQuery, Dual et Direct Lake selon les besoins réels.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{FRESHNESS_NEED}}` | Required freshness | Fraîcheur attendue | Previous day's data at 8 am · Données de la veille à 8 h |
| `{{LICENSING_CONTEXT}}` | Available licences | Licences disponibles | 12 Pro licences, no capacity · 12 licences Pro, aucune capacité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose between Import, DirectQuery, Dual and Direct Lake based on real needs.

# Data supplied
- Source tables: {{SOURCE_TABLES}}
- Data volume: {{DATA_VOLUME}}
- Required freshness: {{FRESHNESS_NEED}}
- Available licences: {{LICENSING_CONTEXT}}

# Method
1. Turn {{FRESHNESS_NEED}} into a numeric delay and the decision it serves.
2. Suggest a mode per table given {{DATA_VOLUME}}.
3. Flag limits, costs and dependencies on {{LICENSING_CONTEXT}}.
4. Define the trial that validates the choice.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of table, mode, reason, limit; trial plan.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant Power BI senior, attentif au modèle avant les visuels.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Choisir entre Import, DirectQuery, Dual et Direct Lake selon les besoins réels.

# Données fournies
- Tables sources : {{SOURCE_TABLES}}
- Volume de données : {{DATA_VOLUME}}
- Fraîcheur attendue : {{FRESHNESS_NEED}}
- Licences disponibles : {{LICENSING_CONTEXT}}

# Méthode
1. Traduis {{FRESHNESS_NEED}} en délai chiffré et en décision concernée.
2. Propose un mode par table selon {{DATA_VOLUME}}.
3. Signale limites, coûts et dépendances à {{LICENSING_CONTEXT}}.
4. Définis l'essai qui valide le choix.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau table, mode, raison, limite ; plan d'essai.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of table, mode, reason, limit; trial plan.

**FR.** Tableau table, mode, raison, limite ; plan d'essai.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Real time" is requested, but the meeting is weekly. Import with eight refreshes a day is enough.

**FR.** « Temps réel » demandé, mais la réunion est hebdomadaire. Import avec huit actualisations par jour suffit.

## VALIDATION · VALIDATION

**EN.** Measure three pages with ten simulated users before deciding.

**FR.** Mesurez trois pages avec dix utilisateurs simulés avant de décider.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Choosing DirectQuery to avoid slimming the model.
- Ignoring the extra load on the source database.

**FR**

- Choisir DirectQuery pour éviter de réduire le modèle.
- Ignorer la charge ajoutée à la base source.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask: "what will you do differently if the figure is one hour old?". The answer picks the mode.
>
> **FR.** Demandez : « que ferez-vous différemment si le chiffre a une heure ? ». La réponse choisit le mode.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-018](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-018.md) · Turn a Power Pivot model into a Power BI model · Transformer un modèle Power Pivot en modèle Power BI
- [GR-PBI-018](GR-PBI-018.md) · Optimise a DirectQuery report · Optimiser un rapport DirectQuery
- [GR-COP-013](../../15-Microsoft-Copilot/prompts/GR-COP-013.md) · Choose the first Copilot use cases · Choisir les premiers cas d'usage Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
