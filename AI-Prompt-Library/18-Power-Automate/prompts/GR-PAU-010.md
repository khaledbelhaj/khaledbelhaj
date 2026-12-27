# GR-PAU-010 · Document a flow for maintenance

### Documenter un flux pour sa maintenance

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-010)

| Field | Value |
|---|---|
| **ID** | GR-PAU-010 |
| **CATEGORY** | Power Automate · Make reliable and maintain |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Let another person take over a flow without its author.

**FR.** Permettre à une autre personne de reprendre un flux sans son auteur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Let another person take over a flow without its author.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Stakeholders (roles): {{STAKEHOLDERS}}
- Known issues: {{KNOWN_ISSUES}}

# Method
1. Summarise purpose, trigger, frequency and effect of a stoppage.
2. List connections, folders and variables, without secrets.
3. Describe three likely failures and their fix.
4. Add the test to run after a change.

# Rules
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page sheet, dependency table, failures, test.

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
Permettre à une autre personne de reprendre un flux sans son auteur.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}
- Problèmes connus : {{KNOWN_ISSUES}}

# Méthode
1. Résume but, déclencheur, fréquence et effet d'un arrêt.
2. Liste connexions, dossiers et variables, sans secret.
3. Décris les trois pannes probables et leur réparation.
4. Ajoute le test après modification.

# Règles
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'une page, table des dépendances, pannes, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page sheet, dependency table, failures, test.

**FR.** Fiche d'une page, table des dépendances, pannes, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Failure 1: expired connection. Sign: 401 failure. Fix: reconnect the service account.

**FR.** Panne 1 : connexion expirée. Signe : échec en 401. Réparation : reconnecter le compte de service.

## VALIDATION · VALIDATION

**EN.** A colleague fixes a provoked failure using the sheet alone.

**FR.** Un collègue répare une panne provoquée avec la seule fiche.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing a password in the sheet.
- Describing every click instead of the purpose.

**FR**

- Écrire un mot de passe dans la fiche.
- Décrire chaque clic au lieu du but.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Name the actions in the flow itself. It is the most-read documentation.
>
> **FR.** Nommez les actions dans le flux lui-même. C'est la documentation la plus lue.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-008](GR-PAU-008.md) · Audit a team's flows · Auditer les flux d'une équipe
- [GR-PBI-024](../../03-Power-BI/prompts/GR-PBI-024.md) · Write a report's technical documentation · Rédiger la documentation technique d'un rapport
- [GR-AGT-011](../../16-AI-Agents/prompts/GR-AGT-011.md) · Data quality agent · Agent de contrôle qualité des données

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
