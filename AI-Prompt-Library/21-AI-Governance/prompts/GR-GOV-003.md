# GR-GOV-003 · Write an AI usage policy

### Rédiger une charte d'usage de l'IA

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-003)

| Field | Value |
|---|---|
| **ID** | GR-GOV-003 |
| **CATEGORY** | AI Governance · Rules and confidentiality |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Write short, understandable, applicable rules.

**FR.** Écrire des règles courtes, compréhensibles et applicables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORGANIZATION_CONTEXT}}` | Organisation context | Contexte de l'organisation | 160 people, three sites · 160 personnes, trois sites |
| `{{APPROVED_TOOLS}}` | Approved tools | Outils approuvés | Copilot Chat with a work account · Copilot Chat avec compte professionnel |
| `{{SENSITIVE_FIELDS}}` | Sensitive fields | Champs sensibles | Pay, health, address · Salaire, santé, adresse |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write short, understandable, applicable rules.

# Data supplied
- Organisation context: {{ORGANIZATION_CONTEXT}}
- Approved tools: {{APPROVED_TOOLS}}
- Sensitive fields: {{SENSITIVE_FIELDS}}

# Method
1. Describe three levels: allowed, with approval, forbidden.
2. Give two everyday examples per level.
3. State who answers questions and how fast.
4. Add the human review rule.

# Rules
- Flag points to be approved by legal and the data protection officer.
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page policy, examples, FAQ, points to approve.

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
Écrire des règles courtes, compréhensibles et applicables.

# Données fournies
- Contexte de l'organisation : {{ORGANIZATION_CONTEXT}}
- Outils approuvés : {{APPROVED_TOOLS}}
- Champs sensibles : {{SENSITIVE_FIELDS}}

# Méthode
1. Décris trois niveaux : autorisé, avec accord, interdit.
2. Donne deux exemples du quotidien par niveau.
3. Précise qui répond aux questions et sous quel délai.
4. Ajoute la règle de relecture humaine.

# Règles
- Signale les points à faire valider par le service juridique et le responsable des données.
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Charte d'une page, exemples, questions fréquentes, points à valider.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page policy, examples, FAQ, points to approve.

**FR.** Charte d'une page, exemples, questions fréquentes, points à valider.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Forbidden: pasting a customer contract into an unapproved tool. Allowed: rewording an e-mail without customer data.

**FR.** Interdit : coller un contrat client dans un outil non approuvé. Autorisé : reformuler un e-mail sans donnée client.

## VALIDATION · VALIDATION

**EN.** A newcomer correctly sorts five situations.

**FR.** Un nouvel arrivant classe correctement cinq situations.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Banning everything: use goes underground.
- Writing twelve pages.

**FR**

- Tout interdire : l'usage devient caché.
- Écrire douze pages.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Provide an approved tool with the policy. Otherwise it will be bypassed.
>
> **FR.** Donnez un outil autorisé avec la charte. Sinon, elle sera contournée le jour même.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-009](../../18-Power-Automate/prompts/GR-PAU-009.md) · Add AI to a flow with control · Ajouter l'IA dans un flux avec contrôle
- [GR-PBI-023](../../03-Power-BI/prompts/GR-PBI-023.md) · Set up proportionate Power BI governance · Établir une gouvernance Power BI proportionnée
- [GR-ENG-011](../../02-Prompt-Engineering/prompts/GR-ENG-011.md) · Add good examples to a prompt · Ajouter de bons exemples à un prompt

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
