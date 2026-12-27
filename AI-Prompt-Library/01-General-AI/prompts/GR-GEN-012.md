# GR-GEN-012 · Run a focused PESTEL analysis

### Réaliser une analyse PESTEL ciblée

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-012)

| Field | Value |
|---|---|
| **ID** | GR-GEN-012 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Identify the few external factors that can really change a project.

**FR.** Identifier les quelques facteurs externes qui peuvent vraiment changer un projet.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORGANIZATION_CONTEXT}}` | Organisation context | Contexte de l'organisation | 160 people, three sites · 160 personnes, trois sites |
| `{{SECTOR}}` | Sector | Secteur | Retail · Distribution |
| `{{TIME_HORIZON}}` | Time horizon | Horizon de temps | 3 years · 3 ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Identify the few external factors that can really change a project.

# Data supplied
- Organisation context: {{ORGANIZATION_CONTEXT}}
- Sector: {{SECTOR}}
- Time horizon: {{TIME_HORIZON}}

# Method
1. Look for two dated, sourced factors per dimension.
2. Assess effect and likelihood over {{TIME_HORIZON}}.
3. Keep the five most important.
4. Attach a signal to watch and a response.

# Rules
- Mark "source needed" on any information you cannot verify.
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of factor, source, effect, likelihood, signal, response.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Identifier les quelques facteurs externes qui peuvent vraiment changer un projet.

# Données fournies
- Contexte de l'organisation : {{ORGANIZATION_CONTEXT}}
- Secteur : {{SECTOR}}
- Horizon de temps : {{TIME_HORIZON}}

# Méthode
1. Cherche deux facteurs par dimension, datés et sourcés.
2. Évalue effet et probabilité sur {{TIME_HORIZON}}.
3. Garde les cinq plus importants.
4. Associe un signal à surveiller et une réponse.

# Règles
- Marque « à sourcer » toute information que tu ne peux pas vérifier.
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau facteur, source, effet, probabilité, signal, réponse.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of factor, source, effect, likelihood, signal, response.

**FR.** Tableau facteur, source, effet, probabilité, signal, réponse.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Legal: mandatory e-invoicing on a date to be confirmed. Signal: publication of the text. Response: software inventory.

**FR.** Légal : facturation électronique obligatoire à une date à confirmer. Signal : publication du texte. Réponse : inventaire des logiciels.

## VALIDATION · VALIDATION

**EN.** Check the five selected sources.

**FR.** Vérifiez les cinq sources retenues.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Filling all six boxes equally.
- Forgetting the time horizon.

**FR**

- Remplir les six cases à égalité.
- Oublier l'horizon de temps.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Six boxes, but often only two factors matter. Say which.
>
> **FR.** Six cases, mais souvent deux facteurs seulement comptent. Dites lesquels.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRJ-004](../../22-Project-Management/prompts/GR-PRJ-004.md) · Set up a useful risk register · Établir un registre des risques utile
- [GR-CTL-015](../../10-Management-Control/prompts/GR-CTL-015.md) · Run a sensitivity analysis · Mener une analyse de sensibilité
- [GR-AGT-012](../../16-AI-Agents/prompts/GR-AGT-012.md) · Document watch agent · Agent de veille documentaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
