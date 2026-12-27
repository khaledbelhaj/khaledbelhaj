# GR-COP-003 · Summarise a long Outlook thread

### Résumer un long échange Outlook

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-003)

| Field | Value |
|---|---|
| **ID** | GR-COP-003 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 3 min |
| **FOR** | Microsoft 365 user, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Understand an e-mail thread: decisions, disagreements, requests.

**FR.** Comprendre un fil d'e-mails : décisions, désaccords, demandes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{USAGE_SITUATION}}` | Situation of use | Situation d'usage | Every Monday, for the 9 am meeting · Chaque lundi, pour la réunion de 9 h |
| `{{PARTICIPANTS}}` | Participants (roles) | Participants (rôles) | Buyer, logistics manager · Acheteur, responsable logistique |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand an e-mail thread: decisions, disagreements, requests.

# Data supplied
- Situation of use: {{USAGE_SITUATION}}
- Participants (roles): {{PARTICIPANTS}}

# Method
1. Summarise the thread in three lines.
2. List decisions and who made each.
3. Note unanswered questions.
4. Say what is expected of me and by when.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three lines, decision table, questions, my next action.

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
Comprendre un fil d'e-mails : décisions, désaccords, demandes.

# Données fournies
- Situation d'usage : {{USAGE_SITUATION}}
- Participants (rôles) : {{PARTICIPANTS}}

# Méthode
1. Résume l'échange en trois lignes.
2. Liste décisions et auteur de chacune.
3. Relève les questions restées sans réponse.
4. Dis ce que l'on attend de moi et pour quand.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois lignes, tableau des décisions, questions, ma prochaine action.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three lines, decision table, questions, my next action.

**FR.** Trois lignes, tableau des décisions, questions, ma prochaine action.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Decision: postponed to 12 May (Leïla). Unanswered: who informs the customer?

**FR.** Décision : report au 12 mai (Leïla). Sans réponse : qui prévient le client ?

## VALIDATION · VALIDATION

**EN.** Check date and author in the original message.

**FR.** Vérifiez la date et l'auteur dans le message d'origine.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Replying to all from the summary alone.
- Missing an attachment.

**FR**

- Répondre à tous à partir du seul résumé.
- Rater une pièce jointe.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask above all for unanswered questions. That is where you can help.
>
> **FR.** Demandez surtout les questions sans réponse. C'est là que l'on peut être utile.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision
- [GR-COP-005](GR-COP-005.md) · Catch up on a missed Teams meeting · Rattraper une réunion Teams manquée
- [GR-AGT-025](../../16-AI-Agents/prompts/GR-AGT-025.md) · Write an agent's user guide · Écrire le guide d'utilisation d'un agent

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
