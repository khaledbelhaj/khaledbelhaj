# GR-PBI-020 · Diagnose a refresh failure

### Diagnostiquer un échec d'actualisation

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-020)

| Field | Value |
|---|---|
| **ID** | GR-PBI-020 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find why a refresh failed and stop it happening again.

**FR.** Trouver la cause d'une actualisation échouée et éviter qu'elle se reproduise.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
| `{{REFRESH_HISTORY}}` | Run history | Historique d'exécution | 10 runs, 2 failures, 14 minutes on average · 10 exécutions, 2 échecs, 14 minutes en moyenne |
| `{{SOURCE_TYPE}}` | Source type | Type de source | SharePoint folder of Excel files · Dossier SharePoint de fichiers Excel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find why a refresh failed and stop it happening again.

# Data supplied
- Error message: {{ERROR_MESSAGE}}
- Run history: {{REFRESH_HISTORY}}
- Source type: {{SOURCE_TYPE}}

# Method
1. Classify {{ERROR_MESSAGE}}: credentials, gateway, source, data, memory, timeout.
2. Look in {{REFRESH_HISTORY}} for what changed before the first failure.
3. Give checks in order, from quickest to longest.
4. Suggest the alert and the prevention.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Check tree, likely cause with evidence, prevention.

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
Trouver la cause d'une actualisation échouée et éviter qu'elle se reproduise.

# Données fournies
- Message d'erreur : {{ERROR_MESSAGE}}
- Historique d'exécution : {{REFRESH_HISTORY}}
- Type de source : {{SOURCE_TYPE}}

# Méthode
1. Classe {{ERROR_MESSAGE}} : identifiants, passerelle, source, données, mémoire, délai.
2. Cherche dans {{REFRESH_HISTORY}} ce qui a changé avant le premier échec.
3. Donne les vérifications dans l'ordre, de la plus rapide à la plus longue.
4. Propose l'alerte et la prévention.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Arbre de vérification, cause probable et preuve, prévention.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Check tree, likely cause with evidence, prevention.

**FR.** Arbre de vérification, cause probable et preuve, prévention.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Fails every first Monday at 6 am: the database is under maintenance. Moving the schedule is enough.

**FR.** Échec chaque premier lundi à 6 h : la base est en maintenance. Décaler l'horaire suffit.

## VALIDATION · VALIDATION

**EN.** Three successful refreshes in a row, one of them in the usual slot.

**FR.** Trois actualisations réussies d'affilée, dont une au créneau habituel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Retrying without reading the full message.
- Using a colleague's personal account as the credential.

**FR**

- Relancer sans lire le message complet.
- Utiliser le compte personnel d'un collègue comme identifiant.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The first question is not "which error?" but "what changed yesterday?".
>
> **FR.** La première question n'est pas « quelle erreur ? » mais « qu'est-ce qui a changé hier ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-068](../../04-Excel/prompts/GR-XLS-068.md) · Diagnose a failing Excel query · Diagnostiquer une requête Excel qui échoue
- [GR-XPB-033](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-033.md) · Test the refresh of an online Excel file · Tester l'actualisation d'un fichier Excel en ligne
- [GR-ENG-018](../../02-Prompt-Engineering/prompts/GR-ENG-018.md) · Diagnose a poor AI answer · Diagnostiquer une mauvaise réponse d'IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
