# GR-SAL-003 · Analyse a sales pipeline

### Analyser un portefeuille d'opportunités

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-003)

| Field | Value |
|---|---|
| **ID** | GR-SAL-003 |
| **CATEGORY** | Sales & Marketing · Sales |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Estimate a realistic pipeline and spot sleeping deals.

**FR.** Estimer un portefeuille réaliste et repérer les affaires qui dorment.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PIPELINE_DATA}}` | Pipeline data | Portefeuille d'opportunités | deal;stage;amount;date;last contact · affaire;étape;montant;date;dernier contact |
| `{{STAGE_DEFINITIONS}}` | Stage definitions | Définition des étapes | Contact 10%, offer 40%, agreement 80% · Contact 10 %, offre 40 %, accord 80 % |
| `{{TIME_HORIZON}}` | Time horizon | Horizon de temps | 3 years · 3 ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Estimate a realistic pipeline and spot sleeping deals.

# Data supplied
- Pipeline data: {{PIPELINE_DATA}}
- Stage definitions: {{STAGE_DEFINITIONS}}
- Time horizon: {{TIME_HORIZON}}

# Method
1. Check overdue dates and inactive deals.
2. Compute gross and weighted pipeline.
3. Compare deal age with the usual cycle.
4. Suggest five priority actions.

# Rules
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table by stage, deals at risk, range forecast, actions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller commercial honnête et orienté client.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Estimer un portefeuille réaliste et repérer les affaires qui dorment.

# Données fournies
- Portefeuille d'opportunités : {{PIPELINE_DATA}}
- Définition des étapes : {{STAGE_DEFINITIONS}}
- Horizon de temps : {{TIME_HORIZON}}

# Méthode
1. Contrôle les dates dépassées et les affaires sans activité.
2. Calcule le portefeuille brut et pondéré.
3. Compare l'âge des affaires au délai habituel.
4. Propose cinq actions prioritaires.

# Règles
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau par étape, affaires à risque, prévision en fourchette, actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table by stage, deals at risk, range forecast, actions.

**FR.** Tableau par étape, affaires à risque, prévision en fourchette, actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 1.2M gross, 430k weighted, of which 180k without contact for 60 days: cautious forecast 250k.

**FR.** 1,2 M brut, 430 k pondéré, dont 180 k sans contact depuis 60 jours : prévision prudente 250 k.

## VALIDATION · VALIDATION

**EN.** Compare the probabilities used with the actual win rate.

**FR.** Comparez les probabilités utilisées au taux de réussite réel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping a deal "almost won" for a year.
- Mistaking weighted for certain.

**FR**

- Garder une affaire « presque gagnée » depuis un an.
- Confondre pondéré et certain.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Close dead deals. The pipeline falls, the forecast improves.
>
> **FR.** Fermez les affaires mortes. Le portefeuille baisse, la prévision s'améliore.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-012](../../09-Finance-Accounting/prompts/GR-FIN-012.md) · Analyse receivables by age · Analyser les créances clients par ancienneté
- [GR-DAX-024](../../06-DAX/prompts/GR-DAX-024.md) · Use an inactive relationship at the right time · Utiliser une relation inactive au bon moment
- [GR-XLS-050](../../04-Excel/prompts/GR-XLS-050.md) · Analyse sales by region and product · Analyser des ventes par région et produit

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
