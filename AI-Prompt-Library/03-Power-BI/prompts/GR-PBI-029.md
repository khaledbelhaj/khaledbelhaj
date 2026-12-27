# GR-PBI-029 · Prepare a useful Power BI support ticket

### Préparer un ticket de support Power BI utile

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-029)

| Field | Value |
|---|---|
| **ID** | GR-PBI-029 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Describe a problem so that it is solved in the first exchange.

**FR.** Décrire un problème de façon qu'il soit résolu au premier échange.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROBLEM_DESCRIPTION}}` | Problem description | Description du problème | The total has been wrong since Monday · Le total est faux depuis lundi |
| `{{ENVIRONMENTS}}` | Environments | Environnements | Development, test, production · Développement, test, production |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Describe a problem so that it is solved in the first exchange.

# Data supplied
- Problem description: {{PROBLEM_DESCRIPTION}}
- Environments: {{ENVIRONMENTS}}

# Method
1. Turn {{PROBLEM_DESCRIPTION}} into: expected, observed, steps, frequency.
2. Complete with {{ENVIRONMENTS}}: version, licence, browser, workspace.
3. Suggest the minimal example that reproduces the problem.
4. Remove any confidential data.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ready-to-send ticket, attachment list, missing information.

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
Décrire un problème de façon qu'il soit résolu au premier échange.

# Données fournies
- Description du problème : {{PROBLEM_DESCRIPTION}}
- Environnements : {{ENVIRONMENTS}}

# Méthode
1. Transforme {{PROBLEM_DESCRIPTION}} en : attendu, observé, étapes, fréquence.
2. Complète avec {{ENVIRONMENTS}} : version, licence, navigateur, espace.
3. Propose l'exemple minimal qui reproduit le problème.
4. Retire toute donnée confidentielle.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Ticket prêt à envoyer, liste des pièces, informations manquantes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ready-to-send ticket, attachment list, missing information.

**FR.** Ticket prêt à envoyer, liste des pièces, informations manquantes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Expected: 2025 filter applied. Observed: all years. Steps: open through the "Board" bookmark. Frequency: always.

**FR.** Attendu : filtre 2025 appliqué. Observé : toutes les années. Étapes : ouvrir par le signet « Direction ». Fréquence : toujours.

## VALIDATION · VALIDATION

**EN.** A colleague reproduces the problem from the ticket alone.

**FR.** Un collègue reproduit le problème avec le seul ticket.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "it does not work".
- Attaching a file with customer data.

**FR**

- Écrire « ça ne marche pas ».
- Joindre un fichier avec des données clients.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Building the minimal example often reveals the cause.
>
> **FR.** En construisant l'exemple minimal, on trouve souvent la cause soi-même.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ADV-003](../../27-Advanced-Use-Cases/prompts/GR-ADV-003.md) · Classify support tickets at scale · Classer des tickets de support à grande échelle
- [GR-PUB-008](../../24-Public-Sector/prompts/GR-PUB-008.md) · Publish useful open data · Publier des données ouvertes utiles
- [GR-GEN-016](../../01-General-AI/prompts/GR-GEN-016.md) · Find the root cause of a problem · Trouver la cause profonde d'un problème

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
