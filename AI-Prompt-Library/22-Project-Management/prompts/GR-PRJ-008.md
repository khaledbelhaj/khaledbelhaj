# GR-PRJ-008 · Lead change with users

### Conduire le changement auprès des utilisateurs

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-008)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-008 |
| **CATEGORY** | Project Management · Run and close |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Prepare adoption of a new tool or method.

**FR.** Préparer l'adoption d'un nouvel outil ou d'une nouvelle méthode.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CHANGE_DESCRIPTION}}` | Planned change | Changement prévu | The Excel file is replaced by a report · Le fichier Excel est remplacé par un rapport |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{CURRENT_PRACTICES}}` | Current practices | Pratiques actuelles | Everyone keeps their own file version · Chacun garde sa version du fichier |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prepare adoption of a new tool or method.

# Data supplied
- Planned change: {{CHANGE_DESCRIPTION}}
- Stakeholders (roles): {{STAKEHOLDERS}}
- Current practices: {{CURRENT_PRACTICES}}

# Method
1. Describe what each group gains, loses and fears.
2. Choose relays and their role.
3. Write messages: before, launch day, two weeks later.
4. Define two real-usage measures.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Group map, calendar, messages, measures.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es chef de projet expérimenté qui rend les risques visibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Préparer l'adoption d'un nouvel outil ou d'une nouvelle méthode.

# Données fournies
- Changement prévu : {{CHANGE_DESCRIPTION}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}
- Pratiques actuelles : {{CURRENT_PRACTICES}}

# Méthode
1. Décris ce que chaque groupe gagne, perd et craint.
2. Choisis des relais et leur rôle.
3. Écris les messages : avant, jour J, après deux semaines.
4. Définis deux mesures d'usage réel.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Carte des groupes, calendrier, messages, mesures.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Group map, calendar, messages, measures.

**FR.** Carte des groupes, calendrier, messages, mesures.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** The accountant loses a file built in 2014. Acknowledge that work and reuse two of its checks.

**FR.** Le comptable perd son fichier de 2014. Reconnaître ce travail et reprendre deux de ses contrôles.

## VALIDATION · VALIDATION

**EN.** Interview three sceptics, not three enthusiasts.

**FR.** Interrogez trois sceptiques, pas trois enthousiastes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Sending one e-mail and one video.
- Keeping the old file open "just in case".

**FR**

- Envoyer un e-mail et une vidéo.
- Garder l'ancien fichier ouvert « au cas où ».

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Announce the closing date of the old tool. Without it, nothing changes.
>
> **FR.** Annoncez la date de fermeture de l'ancien outil. Sans elle, rien ne change.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-004](../../13-Procurement/prompts/GR-PRO-004.md) · Prepare a supplier negotiation · Préparer une négociation fournisseur
- [GR-PRO-006](../../13-Procurement/prompts/GR-PRO-006.md) · Analyse actual delivery lead times · Analyser les délais de livraison réels
- [GR-COP-010](../../15-Microsoft-Copilot/prompts/GR-COP-010.md) · Prepare your day with Copilot · Préparer sa journée avec Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
