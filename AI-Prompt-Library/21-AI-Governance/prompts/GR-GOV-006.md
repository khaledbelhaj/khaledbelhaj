# GR-GOV-006 · Define where humans must approve

### Définir où l'humain doit valider

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-006)

| Field | Value |
|---|---|
| **ID** | GR-GOV-006 |
| **CATEGORY** | AI Governance · Control and steering |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Place useful human approval at the right spot of an AI process.

**FR.** Placer une validation humaine utile, au bon endroit d'un processus avec IA.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{RISK_PRIORITIES}}` | Priority risks | Risques prioritaires | Confidentiality, wrong figure · Confidentialité, erreur de chiffre |
| `{{TEAM_SIZE}}` | Team size | Taille de l'équipe | 4 people · 4 personnes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Place useful human approval at the right spot of an AI process.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Priority risks: {{RISK_PRIORITIES}}
- Team size: {{TEAM_SIZE}}

# Method
1. Find irreversible steps or those affecting a person.
2. Choose: prior approval, sample check, alert.
3. Describe what the approver must look at and time needed.
4. Plan what happens on refusal.

# Rules
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagram, approval table, approver sheet.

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
Placer une validation humaine utile, au bon endroit d'un processus avec IA.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Risques prioritaires : {{RISK_PRIORITIES}}
- Taille de l'équipe : {{TEAM_SIZE}}

# Méthode
1. Repère les étapes irréversibles ou qui touchent une personne.
2. Choisis : validation avant, contrôle par échantillon, alerte.
3. Décris ce que le valideur doit regarder et le temps nécessaire.
4. Prévois quoi faire en cas de refus.

# Règles
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma, table des validations, fiche du valideur.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagram, approval table, approver sheet.

**FR.** Schéma, table des validations, fiche du valideur.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Payment: prior approval, 100%. E-mail sorting: sample of 20 a week.

**FR.** Paiement : validation avant, 100 %. Classement d'e-mails : échantillon de 20 par semaine.

## VALIDATION · VALIDATION

**EN.** Insert an error: does the approver see it?

**FR.** Insérez une erreur : le valideur la voit-il ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for 300 approvals a day.
- Calling a simple click "approval".

**FR**

- Demander de valider 300 éléments par jour.
- Appeler « validation » un simple clic.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An approver who never refuses is not approving. Look at the refusal rate.
>
> **FR.** Un valideur qui n'a jamais refusé ne valide pas. Regardez le taux de refus.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-002](../../18-Power-Automate/prompts/GR-PAU-002.md) · Build an approval flow · Construire un circuit d'approbation
- [GR-AGT-018](../../16-AI-Agents/prompts/GR-AGT-018.md) · Map an agent's rights and actions · Cartographier les droits et actions d'un agent
- [GR-PAU-009](../../18-Power-Automate/prompts/GR-PAU-009.md) · Add AI to a flow with control · Ajouter l'IA dans un flux avec contrôle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
