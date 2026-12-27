# GR-PRO-010 · Prepare a supplier performance review

### Préparer une revue de performance fournisseur

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-010)

| Field | Value |
|---|---|
| **ID** | GR-PRO-010 |
| **CATEGORY** | Procurement · Manage suppliers |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Run a factual meeting ending in commitments.

**FR.** Conduire une réunion factuelle qui finit par des engagements.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SUPPLIER_DATA}}` | Supplier data | Données fournisseurs | order;supplier;promised;received;price · commande;fournisseur;promis;reçu;prix |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{PAST_COMMITMENTS}}` | Past commitments | Engagements précédents | 80% on time in June · 80 % à l'heure en juin |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Run a factual meeting ending in commitments.

# Data supplied
- Supplier data: {{SUPPLIER_DATA}}
- Known issues: {{KNOWN_ISSUES}}
- Past commitments: {{PAST_COMMITMENTS}}

# Method
1. Summarise four facts, positives included.
2. Check {{PAST_COMMITMENTS}} one by one.
3. Prepare a question per issue, including our share of responsibility.
4. Suggest three measurable commitments, on both sides.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Agenda, fact sheet, commitments, minutes template.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es acheteur expérimenté, loyal et factuel.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Conduire une réunion factuelle qui finit par des engagements.

# Données fournies
- Données fournisseurs : {{SUPPLIER_DATA}}
- Problèmes connus : {{KNOWN_ISSUES}}
- Engagements précédents : {{PAST_COMMITMENTS}}

# Méthode
1. Résume quatre faits, positifs compris.
2. Vérifie {{PAST_COMMITMENTS}} un par un.
3. Prépare une question par problème, avec notre part de responsabilité.
4. Propose trois engagements mesurables, des deux côtés.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Ordre du jour, fiche de faits, engagements, compte rendu type.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Agenda, fact sheet, commitments, minutes template.

**FR.** Ordre du jour, fiche de faits, engagements, compte rendu type.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** S09 commitment: 80% on time in June. Ours: forecasts sent ten days earlier.

**FR.** Engagement S09 : 80 % à l'heure en juin. Le nôtre : prévisions envoyées dix jours plus tôt.

## VALIDATION · VALIDATION

**EN.** Each commitment has a figure, a date and a name.

**FR.** Chaque engagement a un chiffre, une date et un nom.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reading an indictment.
- Forgetting our own late payments.

**FR**

- Lire un réquisitoire.
- Oublier nos propres retards de paiement.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask: "what do we do that makes your life harder?".
>
> **FR.** Demandez : « qu'est-ce que nous faisons qui vous complique la vie ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-014](../../16-AI-Agents/prompts/GR-AGT-014.md) · Meeting preparation agent · Agent de préparation de réunion
- [GR-HRM-010](../../11-Human-Resources/prompts/GR-HRM-010.md) · Prepare an annual review · Préparer un entretien annuel
- [GR-PRJ-009](../../22-Project-Management/prompts/GR-PRJ-009.md) · Run a lessons-learned review · Animer un retour d'expérience

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
