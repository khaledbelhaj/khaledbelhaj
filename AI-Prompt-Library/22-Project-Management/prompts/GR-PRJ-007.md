# GR-PRJ-007 · Prioritise a request list

### Prioriser une liste de demandes

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-007)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-007 |
| **CATEGORY** | Project Management · Run and close |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Rank requests by value, effort and real urgency.

**FR.** Classer des demandes selon valeur, effort et urgence réelle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REQUEST_LIST}}` | Request list | Liste des demandes | New filter, PDF export, total fix · Nouveau filtre, export PDF, correction du total |
| `{{DECISION_CRITERIA}}` | Decision criteria | Critères de décision | Cost 40%, time 30%, risk 30% · Coût 40 %, délai 30 %, risque 30 % |
| `{{TEAM_SIZE}}` | Team size | Taille de l'équipe | 4 people · 4 personnes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Rank requests by value, effort and real urgency.

# Data supplied
- Request list: {{REQUEST_LIST}}
- Decision criteria: {{DECISION_CRITERIA}}
- Team size: {{TEAM_SIZE}}

# Method
1. Merge duplicates and clarify vague requests.
2. Score value and effort with a justification.
3. Spot dependencies and legal obligations.
4. Suggest what is done, later or never.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ranked list, justification, refused requests with message.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es chef de projet expérimenté qui rend les risques visibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Classer des demandes selon valeur, effort et urgence réelle.

# Données fournies
- Liste des demandes : {{REQUEST_LIST}}
- Critères de décision : {{DECISION_CRITERIA}}
- Taille de l'équipe : {{TEAM_SIZE}}

# Méthode
1. Regroupe les doublons et clarifie les demandes vagues.
2. Note valeur et effort avec une justification.
3. Repère les dépendances et obligations légales.
4. Propose ce qui sera fait, plus tard ou jamais.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Liste classée, justification, demandes refusées avec message.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ranked list, justification, refused requests with message.

**FR.** Liste classée, justification, demandes refusées avec message.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 23 requests, 6 duplicates, 4 kept this month, 5 refused with reason.

**FR.** 23 demandes, 6 doublons, 4 retenues ce mois, 5 refusées avec raison.

## VALIDATION · VALIDATION

**EN.** Double the weight of effort: does the top change?

**FR.** Doublez le poids de l'effort : le haut du classement change-t-il ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Ranking everything "high priority".
- Letting a request age instead of refusing it.

**FR**

- Tout classer « priorité haute ».
- Laisser vieillir une demande au lieu de la refuser.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A list without refusals is not a priority, it is a stock.
>
> **FR.** Une liste sans refus n'est pas une priorité, c'est un stock.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-008](../../25-Executive-Management/prompts/GR-EXE-008.md) · Prioritise strategic initiatives · Prioriser les initiatives stratégiques
- [GR-ENG-003](../../02-Prompt-Engineering/prompts/GR-ENG-003.md) · Clarify the hidden goal of a request · Clarifier l'objectif caché d'une demande
- [GR-PUB-002](../../24-Public-Sector/prompts/GR-PUB-002.md) · Prepare a reply to a citizen · Préparer une réponse à un usager

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
