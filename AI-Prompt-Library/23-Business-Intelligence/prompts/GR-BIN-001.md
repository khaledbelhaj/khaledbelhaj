# GR-BIN-001 · Gather requirements for a BI project

### Recueillir le besoin d'un projet décisionnel

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-001)

| Field | Value |
|---|---|
| **ID** | GR-BIN-001 |
| **CATEGORY** | Business Intelligence · Strategy and organisation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Go from "I want a dashboard" to the decisions and data needed.

**FR.** Passer de « je veux un tableau de bord » aux décisions et données nécessaires.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_REQUEST}}` | Business request | Demande métier | Sales by region, returns deducted, year 2025 · Ventes par région, retours déduits, année 2025 |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{CURRENT_PRACTICES}}` | Current practices | Pratiques actuelles | Everyone keeps their own file version · Chacun garde sa version du fichier |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Go from "I want a dashboard" to the decisions and data needed.

# Data supplied
- Business request: {{BUSINESS_REQUEST}}
- Stakeholders (roles): {{STAKEHOLDERS}}
- Current practices: {{CURRENT_PRACTICES}}

# Method
1. Prepare ten questions about decisions, not charts.
2. Ask for the last concrete case.
3. Note definitions that differ between people.
4. Summarise: decisions, measures, data, frequency.

# Rules
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Interview guide, summary sheet, definitions to settle.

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
Passer de « je veux un tableau de bord » aux décisions et données nécessaires.

# Données fournies
- Demande métier : {{BUSINESS_REQUEST}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}
- Pratiques actuelles : {{CURRENT_PRACTICES}}

# Méthode
1. Prépare dix questions sur les décisions, pas sur les graphiques.
2. Demande le dernier cas concret.
3. Relève définitions divergentes entre personnes.
4. Résume : décisions, mesures, données, fréquence.

# Règles
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Guide d'entretien, fiche de synthèse, définitions à trancher.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Interview guide, summary sheet, definitions to settle.

**FR.** Guide d'entretien, fiche de synthèse, définitions à trancher.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Active customer": twelve months for sales, an open contract for support. Settle first.

**FR.** « Client actif » : douze mois pour les ventes, un contrat ouvert pour le support. À trancher avant tout.

## VALIDATION · VALIDATION

**EN.** The requester reviews and corrects the sheet.

**FR.** Le demandeur relit et corrige la fiche.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking "which charts do you want?".
- Interviewing only the director.

**FR**

- Demander « quels graphiques voulez-vous ? ».
- Interroger seulement le directeur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "Show me your latest Excel file" is worth an hour of meeting.
>
> **FR.** « Montrez-moi votre dernier fichier Excel » vaut une heure de réunion.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-020](../../01-General-AI/prompts/GR-GEN-020.md) · Prepare questions for an expert interview · Préparer des questions pour un entretien d'expert
- [GR-BIN-007](GR-BIN-007.md) · Measure the value of a BI project · Mesurer la valeur d'un projet décisionnel
- [GR-HRM-006](../../11-Human-Resources/prompts/GR-HRM-006.md) · Build an HR dashboard · Construire un tableau de bord social

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
