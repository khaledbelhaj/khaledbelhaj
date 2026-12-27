# GR-COP-005 · Catch up on a missed Teams meeting

### Rattraper une réunion Teams manquée

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-005)

| Field | Value |
|---|---|
| **ID** | GR-COP-005 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Extract from a transcribed meeting what concerns you.

**FR.** Extraire d'une réunion transcrite ce qui vous concerne.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEETING_DESCRIPTION}}` | Meeting description | Description de la réunion | Supplier review, Tuesday 2 pm, 30 minutes · Revue fournisseur, mardi 14 h, 30 minutes |
| `{{USAGE_SITUATION}}` | Situation of use | Situation d'usage | Every Monday, for the 9 am meeting · Chaque lundi, pour la réunion de 9 h |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Extract from a transcribed meeting what concerns you.

# Data supplied
- Meeting description: {{MEETING_DESCRIPTION}}
- Situation of use: {{USAGE_SITUATION}}

# Method
1. Summarise decisions and their reason.
2. List actions concerning me, with the quotation.
3. Describe disagreements without taking sides.
4. Suggest two questions to ask.

# Rules
- Requires an authorised transcript; respect the rule on informing participants.
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Decisions, my actions with quotation, disagreements, questions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Extraire d'une réunion transcrite ce qui vous concerne.

# Données fournies
- Description de la réunion : {{MEETING_DESCRIPTION}}
- Situation d'usage : {{USAGE_SITUATION}}

# Méthode
1. Résume les décisions et leur raison.
2. Liste les actions qui me concernent, avec la citation.
3. Décris les désaccords sans prendre parti.
4. Propose deux questions à poser.

# Règles
- Nécessite une transcription autorisée ; respecte la règle d'information des participants.
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Décisions, mes actions avec citation, désaccords, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Decisions, my actions with quotation, disagreements, questions.

**FR.** Décisions, mes actions avec citation, désaccords, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Action: "send the March figures", requested at 2:22 pm, no date. To be confirmed.

**FR.** Action : « envoyer les chiffres de mars », demandée à 14 h 22, sans date. À confirmer.

## VALIDATION · VALIDATION

**EN.** Replay the passage behind an important action.

**FR.** Réécoutez le passage d'une action importante.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Believing silence means agreement.
- Attributing a sentence to the wrong person.

**FR**

- Croire que le silence vaut accord.
- Attribuer une phrase à la mauvaise personne.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Confirm your actions in writing. A transcript can get a name wrong.
>
> **FR.** Confirmez vos actions par écrit. Une transcription peut se tromper de nom.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-003](GR-COP-003.md) · Summarise a long Outlook thread · Résumer un long échange Outlook
- [GR-AGT-014](../../16-AI-Agents/prompts/GR-AGT-014.md) · Meeting preparation agent · Agent de préparation de réunion
- [GR-EXE-005](../../25-Executive-Management/prompts/GR-EXE-005.md) · Write a leader's message to teams · Écrire le message d'un dirigeant à ses équipes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
