# GR-PAU-006 · Handle a flow's errors and retries

### Gérer les erreurs et reprises d'un flux

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-006)

| Field | Value |
|---|---|
| **ID** | GR-PAU-006 |
| **CATEGORY** | Power Automate · Make reliable and maintain |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Avoid silent failures and duplicates after a retry.

**FR.** Éviter les échecs silencieux et les doublons après reprise.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Avoid silent failures and duplicates after a retry.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Known issues: {{KNOWN_ISSUES}}
- Stakeholders (roles): {{STAKEHOLDERS}}

# Method
1. Group steps into blocks: try, handle error, finish.
2. Separate temporary and permanent errors.
3. Make each write repeatable without duplicates.
4. Write the alert with a link to the run.

# Rules
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Block structure, error table, uniqueness key, message.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es concepteur de flux Power Automate qui prévoit la panne.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Éviter les échecs silencieux et les doublons après reprise.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Problèmes connus : {{KNOWN_ISSUES}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}

# Méthode
1. Regroupe les étapes en blocs : essayer, traiter l'erreur, terminer.
2. Distingue erreur passagère et définitive.
3. Rends chaque écriture répétable sans doublon.
4. Écris l'alerte avec lien vers l'exécution.

# Règles
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Structure en blocs, table des erreurs, clé d'unicité, message.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Block structure, error table, uniqueness key, message.

**FR.** Structure en blocs, table des erreurs, clé d'unicité, message.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Key "invoice number + date": the retry updates the row instead of creating a second one.

**FR.** Clé « numéro de facture + date » : la relance met à jour la ligne au lieu d'en créer une seconde.

## VALIDATION · VALIDATION

**EN.** Cut the network midway, rerun: no duplicates.

**FR.** Coupez le réseau au milieu, relancez : aucun doublon.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Ignoring "occasional" failures.
- Rerunning a message already sent.

**FR**

- Ignorer les échecs « de temps en temps ».
- Relancer un envoi déjà effectué.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Cause the error on purpose before go-live. You will see whether the alert arrives.
>
> **FR.** Provoquez l'erreur exprès avant la mise en service. Vous verrez si l'alerte arrive.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-001](GR-PAU-001.md) · Describe a Power Automate flow before building it · Décrire un flux Power Automate avant de le créer
- [GR-PAU-010](GR-PAU-010.md) · Document a flow for maintenance · Documenter un flux pour sa maintenance
- [GR-PQ-003](../../05-Power-Query/prompts/GR-PQ-003.md) · Isolate row errors without blocking refresh · Isoler les erreurs de ligne sans bloquer l'actualisation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
