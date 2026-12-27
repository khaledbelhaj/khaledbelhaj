# GR-XPB-029 · Support users attached to Excel

### Accompagner les utilisateurs attachés à Excel

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-029)

| Field | Value |
|---|---|
| **ID** | GR-XPB-029 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Trainer, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Get the new report adopted by answering real objections.

**FR.** Faire adopter le nouveau rapport en répondant aux objections réelles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CURRENT_PRACTICES}}` | Current practices | Pratiques actuelles | Everyone keeps their own file version · Chacun garde sa version du fichier |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get the new report adopted by answering real objections.

# Data supplied
- User profiles: {{USER_PROFILES}}
- Current practices: {{CURRENT_PRACTICES}}

# Method
1. Restate likely objections from {{USER_PROFILES}} without judging.
2. Separate real loss, fear and habit.
3. Prepare an answer, a demonstration and a compromise for each.
4. Plan the first thirty days.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of objection, nature, answer, evidence; 30-day plan.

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
Faire adopter le nouveau rapport en répondant aux objections réelles.

# Données fournies
- Profils d'utilisateurs : {{USER_PROFILES}}
- Pratiques actuelles : {{CURRENT_PRACTICES}}

# Méthode
1. Reformule les objections probables de {{USER_PROFILES}} sans les juger.
2. Sépare perte réelle, crainte et habitude.
3. Prépare une réponse, une démonstration et un compromis pour chacune.
4. Planifie les trente premiers jours.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau objection, nature, réponse, preuve ; plan de 30 jours.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of objection, nature, answer, evidence; 30-day plan.

**FR.** Tableau objection, nature, réponse, preuve ; plan de 30 jours.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "I can no longer correct it": real loss. Compromise: a "report an error" button followed up within 24 h.

**FR.** « Je ne peux plus corriger » : perte réelle. Compromis : un bouton « signaler une erreur » suivi sous 24 h.

## VALIDATION · VALIDATION

**EN.** Interview three reluctant users at day 30.

**FR.** Interrogez trois utilisateurs réticents à J+30.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Training everyone on everything.
- Calling a valid remark "resistance".

**FR**

- Former tout le monde à tout.
- Appeler « résistance » une remarque juste.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The harshest critic often knows the exceptions best. Invite them to testing.
>
> **FR.** Le plus critique connaît souvent le mieux les exceptions. Invitez-le à la recette.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SAL-006](../../12-Sales-Marketing/prompts/GR-SAL-006.md) · Answer price objections · Répondre aux objections sur le prix
- [GR-DAT-011](../../08-Data-Analysis/prompts/GR-DAT-011.md) · Write a defensible analysis conclusion · Rédiger une conclusion d'analyse défendable
- [GR-PRJ-008](../../22-Project-Management/prompts/GR-PRJ-008.md) · Lead change with users · Conduire le changement auprès des utilisateurs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
