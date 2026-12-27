# GR-COP-004 · Review an e-mail before sending with Copilot

### Relire un e-mail avant envoi avec Copilot

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-004)

| Field | Value |
|---|---|
| **ID** | GR-COP-004 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Check an Outlook draft's clarity, tone and commitments.

**FR.** Contrôler clarté, ton et engagement d'un brouillon Outlook.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DRAFT_TEXT}}` | Draft | Brouillon | Paste the draft · Coller le brouillon |
| `{{RESPONSE_GOAL}}` | Reply goal | But de la réponse | Keep the customer and confirm the date · Garder le client et confirmer la date |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Check an Outlook draft's clarity, tone and commitments.

# Data supplied
- Draft: {{DRAFT_TEXT}}
- Reply goal: {{RESPONSE_GOAL}}

# Method
1. Say what the reader will understand and feel.
2. Spot ambiguous, harsh or useless sentences.
3. Check that the requested action and date are visible.
4. Suggest a shorter version without changing the meaning.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Four-point opinion, shorter version.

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
Contrôler clarté, ton et engagement d'un brouillon Outlook.

# Données fournies
- Brouillon : {{DRAFT_TEXT}}
- But de la réponse : {{RESPONSE_GOAL}}

# Méthode
1. Dis ce que le lecteur comprendra et ressentira.
2. Repère phrases ambiguës, dures ou inutiles.
3. Vérifie que l'action demandée et la date sont visibles.
4. Propose une version plus courte sans changer le sens.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Avis en quatre points, version courte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Four-point opinion, shorter version.

**FR.** Avis en quatre points, version courte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "As already said": read as a reproach. Replace with "As a reminder, the date is the 12th".

**FR.** « Comme déjà dit » : perçu comme un reproche. Remplacer par « Pour rappel, la date est le 12 ».

## VALIDATION · VALIDATION

**EN.** The recipient knows what to do in the first two lines.

**FR.** Le destinataire sait quoi faire dès les deux premières lignes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Accepting a tone that is not yours.
- Leaving a promise added by AI.

**FR**

- Accepter un ton qui n'est pas le vôtre.
- Laisser une promesse ajoutée par l'IA.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Reread the future tense verbs. Each one is a promise.
>
> **FR.** Relisez les verbes au futur. Chacun est une promesse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-003](GR-COP-003.md) · Summarise a long Outlook thread · Résumer un long échange Outlook
- [GR-PRO-010](../../13-Procurement/prompts/GR-PRO-010.md) · Prepare a supplier performance review · Préparer une revue de performance fournisseur
- [GR-GEN-010](../../01-General-AI/prompts/GR-GEN-010.md) · Answer a delicate e-mail · Répondre à un e-mail délicat

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
