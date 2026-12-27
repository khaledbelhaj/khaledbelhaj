# GR-GOV-004 · Assess the risks of an AI use case

### Évaluer les risques d'un cas d'usage d'IA

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-004)

| Field | Value |
|---|---|
| **ID** | GR-GOV-004 |
| **CATEGORY** | AI Governance · Rules and confidentiality |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Decide whether a use is acceptable and with which guardrails.

**FR.** Décider si un usage est acceptable et avec quels garde-fous.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{USE_CASE_DESCRIPTION}}` | Use case description | Description du cas d'usage | AI suggests replies to complaints · L'IA propose une réponse aux réclamations |
| `{{AFFECTED_PEOPLE}}` | People affected | Personnes concernées | Users without internet access · Usagers sans accès internet |
| `{{SECTOR}}` | Sector | Secteur | Retail · Distribution |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide whether a use is acceptable and with which guardrails.

# Data supplied
- Use case description: {{USE_CASE_DESCRIPTION}}
- People affected: {{AFFECTED_PEOPLE}}
- Sector: {{SECTOR}}

# Method
1. Describe what AI does and who suffers from an error.
2. Assess severity, frequency and ability to detect the error.
3. Examine data, bias, security, dependency and appeal.
4. Suggest guardrails and decision: yes, with conditions, no.

# Rules
- Remind to check the law in force in the country with a lawyer.
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Risk sheet, guardrails, decision, legal points.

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
Décider si un usage est acceptable et avec quels garde-fous.

# Données fournies
- Description du cas d'usage : {{USE_CASE_DESCRIPTION}}
- Personnes concernées : {{AFFECTED_PEOPLE}}
- Secteur : {{SECTOR}}

# Méthode
1. Décris ce que l'IA fait et qui subit une erreur.
2. Évalue gravité, fréquence et possibilité de détecter l'erreur.
3. Examine données, biais, sécurité, dépendance et recours.
4. Propose garde-fous et décision : oui, sous conditions, non.

# Règles
- Rappelle de vérifier le cadre légal en vigueur dans le pays, avec un juriste.
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche de risque, garde-fous, décision, points juridiques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Risk sheet, guardrails, decision, legal points.

**FR.** Fiche de risque, garde-fous, décision, points juridiques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** CV sorting: strong effect on people, error hard to see. Decision: no automatic sorting.

**FR.** Tri de CV : effet fort sur des personnes, erreur difficile à voir. Décision : pas de tri automatique.

## VALIDATION · VALIDATION

**EN.** Someone affected by an error has reviewed the sheet.

**FR.** Une personne touchée par l'erreur a relu la fiche.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Assessing the technology and forgetting people.
- Deciding without an appeal process.

**FR**

- Évaluer la technique et oublier les personnes.
- Décider sans prévoir de recours.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask one question first: "who pays when AI is wrong?".
>
> **FR.** Posez une seule question d'abord : « qui paie quand l'IA se trompe ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GOV-005](GR-GOV-005.md) · Keep a register of AI uses · Tenir un registre des usages d'IA
- [GR-PRO-009](../../13-Procurement/prompts/GR-PRO-009.md) · Assess supplier dependency risk · Évaluer le risque de dépendance fournisseur
- [GR-COP-013](../../15-Microsoft-Copilot/prompts/GR-COP-013.md) · Choose the first Copilot use cases · Choisir les premiers cas d'usage Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
