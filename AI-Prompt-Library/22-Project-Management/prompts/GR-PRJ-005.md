# GR-PRJ-005 · Write an honest status report

### Écrire un point d'avancement honnête

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-005)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-005 |
| **CATEGORY** | Project Management · Run and close |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Report the real status and needed help in one minute.

**FR.** Informer en une minute de l'état réel et de l'aide attendue.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{STATUS_NOTES}}` | Status notes | Notes d'avancement | 5 of 7 deliverables, server access pending · 5 livrables sur 7, accès au serveur attendu |
| `{{CONTROL_POINTS}}` | Control points | Points de contrôle | Total equal to accounting · Total égal à la comptabilité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Report the real status and needed help in one minute.

# Data supplied
- Status notes: {{STATUS_NOTES}}
- Control points: {{CONTROL_POINTS}}

# Method
1. Give the colour and the reason in one sentence.
2. Compare delivered with planned.
3. Name blockers with the decision expected.
4. Announce the next three dated steps.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Fifteen lines at most, delivered-planned table, requests.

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
Informer en une minute de l'état réel et de l'aide attendue.

# Données fournies
- Notes d'avancement : {{STATUS_NOTES}}
- Points de contrôle : {{CONTROL_POINTS}}

# Méthode
1. Donne la couleur et la raison en une phrase.
2. Compare livré et prévu.
3. Nomme les blocages avec la décision attendue.
4. Annonce les trois prochaines étapes datées.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Quinze lignes au plus, tableau livré ou prévu, demandes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Fifteen lines at most, delivered-planned table, requests.

**FR.** Quinze lignes au plus, tableau livré ou prévu, demandes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Amber: 5 of 7 deliverables. Decision expected before Thursday: access to the test server.

**FR.** Orange : 5 livrables sur 7. Décision attendue avant jeudi : accès au serveur de test.

## VALIDATION · VALIDATION

**EN.** Nothing written will surprise the team.

**FR.** Rien de ce qui est écrit ne surprendra l'équipe.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Staying green until the day before.
- Listing activities instead of results.

**FR**

- Rester au vert jusqu'à la veille.
- Lister des activités au lieu de résultats.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Turning amber early is a skill, not a confession.
>
> **FR.** Passer à l'orange tôt est une compétence, pas un aveu.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-025](../../16-AI-Agents/prompts/GR-AGT-025.md) · Write an agent's user guide · Écrire le guide d'utilisation d'un agent
- [GR-DAX-001](../../06-DAX/prompts/GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
