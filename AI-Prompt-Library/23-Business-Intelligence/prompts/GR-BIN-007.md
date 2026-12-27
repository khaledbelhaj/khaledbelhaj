# GR-BIN-007 · Measure the value of a BI project

### Mesurer la valeur d'un projet décisionnel

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-007)

| Field | Value |
|---|---|
| **ID** | GR-BIN-007 |
| **CATEGORY** | Business Intelligence · Quality and adoption |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Prove or disprove a report's usefulness with facts.

**FR.** Démontrer ou infirmer l'utilité d'un rapport avec des faits.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_DESCRIPTION}}` | Report description | Description du rapport | Monthly sales tracking, 3 pages · Suivi mensuel des ventes, 3 pages |
| `{{DECISION_LIST}}` | Decisions to inform | Décisions à éclairer | Hire, change supplier · Recruter, changer de fournisseur |
| `{{TIME_SPENT}}` | Time spent | Temps passé | 6 hours a month · 6 heures par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prove or disprove a report's usefulness with facts.

# Data supplied
- Report description: {{REPORT_DESCRIPTION}}
- Decisions to inform: {{DECISION_LIST}}
- Time spent: {{TIME_SPENT}}

# Method
1. List decisions made thanks to the report, with an example.
2. Measure real time saved and what it is used for.
3. Compare with build and upkeep cost.
4. Conclude: develop, keep, stop.

# Rules
- Do not present estimated time as money saved.
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Value sheet, evidence, cost, decision.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es architecte décisionnel qui choisit la solution la plus simple.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Démontrer ou infirmer l'utilité d'un rapport avec des faits.

# Données fournies
- Description du rapport : {{REPORT_DESCRIPTION}}
- Décisions à éclairer : {{DECISION_LIST}}
- Temps passé : {{TIME_SPENT}}

# Méthode
1. Liste les décisions prises grâce au rapport, avec exemple.
2. Mesure le temps gagné réel et ce que l'on en fait.
3. Compare avec coût de création et d'entretien.
4. Conclus : développer, garder, arrêter.

# Règles
- Ne présente pas un temps estimé comme une économie d'argent.
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche de valeur, preuves, coût, décision.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Value sheet, evidence, cost, decision.

**FR.** Fiche de valeur, preuves, coût, décision.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Real decision: P11 price fixed, 21 loss-making sales stopped. Views: 4 a week.

**FR.** Décision réelle : prix de P11 corrigé, 21 ventes à perte arrêtées. Consultations : 4 par semaine.

## VALIDATION · VALIDATION

**EN.** A user confirms each example.

**FR.** Un utilisateur confirme chaque exemple.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting views as value.
- Adding up minutes saved across a thousand people.

**FR**

- Compter les vues comme de la valeur.
- Additionner des minutes gagnées sur mille personnes.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One documented good decision is worth all usage statistics.
>
> **FR.** Une seule bonne décision documentée vaut toutes les statistiques d'usage.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-046](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-046.md) · Estimate time saved without exaggerating · Estimer un gain de temps sans l'exagérer
- [GR-BIN-001](GR-BIN-001.md) · Gather requirements for a BI project · Recueillir le besoin d'un projet décisionnel
- [GR-PRJ-001](../../22-Project-Management/prompts/GR-PRJ-001.md) · Write a project charter · Rédiger une fiche de cadrage de projet

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
