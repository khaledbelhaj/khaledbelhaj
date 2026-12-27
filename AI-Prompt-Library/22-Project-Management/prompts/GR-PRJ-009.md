# GR-PRJ-009 · Run a lessons-learned review

### Animer un retour d'expérience

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-009)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-009 |
| **CATEGORY** | Project Management · Run and close |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Draw three concrete changes from a project for the next one.

**FR.** Tirer d'un projet trois changements concrets pour le suivant.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROJECT_BASELINE}}` | Project baseline | Référence du projet | 7 deliverables, end on 12 May, 18,000 · 7 livrables, fin le 12 mai, 18 000 |
| `{{STATUS_NOTES}}` | Status notes | Notes d'avancement | 5 of 7 deliverables, server access pending · 5 livrables sur 7, accès au serveur attendu |
| `{{PARTICIPANTS}}` | Participants (roles) | Participants (rôles) | Buyer, logistics manager · Acheteur, responsable logistique |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Draw three concrete changes from a project for the next one.

# Data supplied
- Project baseline: {{PROJECT_BASELINE}}
- Status notes: {{STATUS_NOTES}}
- Participants (roles): {{PARTICIPANTS}}

# Method
1. Rebuild the timeline with facts.
2. Compare planned and actual, both ways.
3. Look for causes without naming a culprit.
4. Choose three changes with owner and date.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Timeline, gaps, causes, three commitments, session plan.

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
Tirer d'un projet trois changements concrets pour le suivant.

# Données fournies
- Référence du projet : {{PROJECT_BASELINE}}
- Notes d'avancement : {{STATUS_NOTES}}
- Participants (rôles) : {{PARTICIPANTS}}

# Méthode
1. Reconstitue la chronologie avec les faits.
2. Compare prévu et réel, dans les deux sens.
3. Cherche les causes sans nommer de coupable.
4. Choisis trois changements avec responsable et date.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Chronologie, écarts, causes, trois engagements, déroulé de séance.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Timeline, gaps, causes, three commitments, session plan.

**FR.** Chronologie, écarts, causes, trois engagements, déroulé de séance.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Change: request data access before signing the schedule.

**FR.** Changement : demander les accès aux données avant de signer le planning.

## VALIDATION · VALIDATION

**EN.** On the next project, check the three commitments.

**FR.** Au projet suivant, vérifiez les trois engagements.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing twenty lessons.
- Waiting six months.

**FR**

- Écrire vingt leçons.
- Attendre six mois.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with what worked and why. It is always forgotten.
>
> **FR.** Commencez par ce qui a bien marché et pourquoi. On l'oublie toujours.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-010](../../13-Procurement/prompts/GR-PRO-010.md) · Prepare a supplier performance review · Préparer une revue de performance fournisseur
- [GR-HRM-010](../../11-Human-Resources/prompts/GR-HRM-010.md) · Prepare an annual review · Préparer un entretien annuel
- [GR-PBI-026](../../03-Power-BI/prompts/GR-PBI-026.md) · Compare two versions of a model · Comparer deux versions d'un modèle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
