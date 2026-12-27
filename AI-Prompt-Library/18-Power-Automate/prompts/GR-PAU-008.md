# GR-PAU-008 · Audit a team's flows

### Auditer les flux d'une équipe

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-008)

| Field | Value |
|---|---|
| **ID** | GR-PAU-008 |
| **CATEGORY** | Power Automate · Make reliable and maintain |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Spot orphaned, risky or failing flows.

**FR.** Repérer flux orphelins, risqués ou en échec.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FLOW_LIST}}` | Flow list | Liste des flux | name;owner;frequency;last failure · nom;propriétaire;fréquence;dernier échec |
| `{{ACCESS_RULES}}` | Access rules | Règles d'accès | Each region sees only its own sales · Chaque région ne voit que ses ventes |
| `{{TEAM_SIZE}}` | Team size | Taille de l'équipe | 4 people · 4 personnes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot orphaned, risky or failing flows.

# Data supplied
- Flow list: {{FLOW_LIST}}
- Access rules: {{ACCESS_RULES}}
- Team size: {{TEAM_SIZE}}

# Method
1. List owner, connections, frequency, failures.
2. Spot personal accounts and departed owners.
3. Rank by effect of a stoppage.
4. Suggest: transfer, document, fix, stop.

# Rules
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ranked inventory, risks, transfer plan.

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
Repérer flux orphelins, risqués ou en échec.

# Données fournies
- Liste des flux : {{FLOW_LIST}}
- Règles d'accès : {{ACCESS_RULES}}
- Taille de l'équipe : {{TEAM_SIZE}}

# Méthode
1. Recense propriétaire, connexions, fréquence, échecs.
2. Repère comptes personnels et propriétaires partis.
3. Classe selon l'effet d'un arrêt.
4. Propose : transférer, documenter, corriger, arrêter.

# Règles
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Inventaire classé, risques, plan de transfert.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ranked inventory, risks, transfer plan.

**FR.** Inventaire classé, risques, plan de transfert.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 18 flows, 5 owned by someone who left, 2 of them send invoices.

**FR.** 18 flux, 5 appartiennent à une personne partie, 2 d'entre eux envoient des factures.

## VALIDATION · VALIDATION

**EN.** At least two owners for each important flow.

**FR.** Deux propriétaires au moins pour chaque flux important.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Discovering a flow the day it stops.
- Deleting a flow without finding out what it does.

**FR**

- Découvrir un flux le jour où il s'arrête.
- Supprimer un flux sans chercher ce qu'il fait.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Add flows to the leaver checklist, next to badge and laptop.
>
> **FR.** Ajoutez les flux à la liste des départs, à côté du badge et de l'ordinateur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-010](GR-PAU-010.md) · Document a flow for maintenance · Documenter un flux pour sa maintenance
- [GR-XLS-069](../../04-Excel/prompts/GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe
- [GR-FIN-010](../../09-Finance-Accounting/prompts/GR-FIN-010.md) · Analyse cash flows · Analyser les flux de trésorerie

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
