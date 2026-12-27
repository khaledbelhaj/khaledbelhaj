# GR-GOV-007 · Look for bias in an AI result

### Rechercher des biais dans un résultat d'IA

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-007)

| Field | Value |
|---|---|
| **ID** | GR-GOV-007 |
| **CATEGORY** | AI Governance · Control and steering |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Check whether a result treats groups unequally without a valid reason.

**FR.** Vérifier si un résultat traite des groupes de façon inégale sans raison valable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{AI_OUTPUT}}` | AI answer to review | Réponse d'IA à examiner | Paste the full answer · Coller la réponse complète |
| `{{AFFECTED_PEOPLE}}` | People affected | Personnes concernées | Users without internet access · Usagers sans accès internet |
| `{{EVALUATION_CRITERIA}}` | Evaluation criteria | Critères d'évaluation | Accuracy, clarity, sources · Exactitude, clarté, sources |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Check whether a result treats groups unequally without a valid reason.

# Data supplied
- AI answer to review: {{AI_OUTPUT}}
- People affected: {{AFFECTED_PEOPLE}}
- Evaluation criteria: {{EVALUATION_CRITERIA}}

# Method
1. Define what fair treatment would be here.
2. Compare results between groups, as rates.
3. Replay identical cases changing a single attribute.
4. Separate data, prompt and criterion bias.

# Rules
- Use sensitive attributes only for testing, within an authorised framework.
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Definition, comparison, twin tests, likely cause, action.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable de la gouvernance de l'IA, pragmatique et prudent.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Vérifier si un résultat traite des groupes de façon inégale sans raison valable.

# Données fournies
- Réponse d'IA à examiner : {{AI_OUTPUT}}
- Personnes concernées : {{AFFECTED_PEOPLE}}
- Critères d'évaluation : {{EVALUATION_CRITERIA}}

# Méthode
1. Définis ce que serait un traitement équitable ici.
2. Compare les résultats entre groupes, en taux.
3. Rejoue des cas identiques en changeant un seul attribut.
4. Distingue biais des données, du prompt et du critère.

# Règles
- N'utilise des attributs sensibles que pour le test, avec un cadre autorisé.
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Définition, comparaison, tests jumeaux, cause probable, action.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Definition, comparison, twin tests, likely cause, action.

**FR.** Définition, comparaison, tests jumeaux, cause probable, action.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Same CV, two first names: the assessment changes in 3 cases out of 20. Stop the use.

**FR.** Même CV, deux prénoms : l'appréciation change dans 3 cas sur 20. Arrêter l'usage.

## VALIDATION · VALIDATION

**EN.** Repeat the test: does the gap persist?

**FR.** Répétez le test : l'écart persiste-t-il ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Concluding on five cases.
- Believing that removing a column removes bias.

**FR**

- Conclure sur cinq cas.
- Croire qu'enlever une colonne enlève le biais.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The twin test is simple and telling. Run it before any deployment.
>
> **FR.** Le test jumeau est simple et parlant. Faites-le avant tout déploiement.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PUB-006](../../24-Public-Sector/prompts/GR-PUB-006.md) · Evaluate a public service with data · Évaluer un service public avec des données
- [GR-GOV-004](GR-GOV-004.md) · Assess the risks of an AI use case · Évaluer les risques d'un cas d'usage d'IA
- [GR-DAT-002](../../08-Data-Analysis/prompts/GR-DAT-002.md) · Handle missing values methodically · Traiter les valeurs manquantes avec méthode

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
