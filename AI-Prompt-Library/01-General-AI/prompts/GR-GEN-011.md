# GR-GEN-011 · Build an evidence-based SWOT

### Construire une SWOT fondée sur des preuves

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-011)

| Field | Value |
|---|---|
| **ID** | GR-GEN-011 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Produce a short SWOT where every point rests on a fact.

**FR.** Produire une SWOT courte où chaque point repose sur un fait.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORGANIZATION_CONTEXT}}` | Organisation context | Contexte de l'organisation | 160 people, three sites · 160 personnes, trois sites |
| `{{EVIDENCE}}` | Facts and evidence | Faits et preuves | 2 customers = 41% of revenue · 2 clients = 41 % du chiffre d'affaires |
| `{{STRATEGIC_QUESTION}}` | Strategic question | Question stratégique | How do we depend less on two customers? · Comment dépendre moins de deux clients ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a short SWOT where every point rests on a fact.

# Data supplied
- Organisation context: {{ORGANIZATION_CONTEXT}}
- Facts and evidence: {{EVIDENCE}}
- Strategic question: {{STRATEGIC_QUESTION}}

# Method
1. Sort each item of {{EVIDENCE}} as internal or external.
2. Keep three points per box with evidence.
3. Refuse generalities and ask for the missing fact.
4. Cross the boxes to suggest three options linked to {{STRATEGIC_QUESTION}}.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Matrix with evidence, crossed options, missing facts.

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
Produire une SWOT courte où chaque point repose sur un fait.

# Données fournies
- Contexte de l'organisation : {{ORGANIZATION_CONTEXT}}
- Faits et preuves : {{EVIDENCE}}
- Question stratégique : {{STRATEGIC_QUESTION}}

# Méthode
1. Classe chaque élément d'{{EVIDENCE}} en interne ou externe.
2. Garde trois points par case, avec preuve.
3. Refuse les généralités et demande le fait manquant.
4. Croise les cases pour proposer trois options liées à {{STRATEGIC_QUESTION}}.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Matrice avec preuves, options croisées, faits manquants.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Matrix with evidence, crossed options, missing facts.

**FR.** Matrice avec preuves, options croisées, faits manquants.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Weakness: two customers make 41% of revenue. Threat: one is changing owner. Option: cut that share to 30%.

**FR.** Faiblesse : deux clients font 41 % du chiffre. Menace : l'un change de propriétaire. Option : réduire cette part à 30 %.

## VALIDATION · VALIDATION

**EN.** Ask "how do we know?" for each point.

**FR.** Demandez « comment le savons-nous ? » pour chaque point.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "motivated team" as a strength.
- Stopping at the matrix.

**FR**

- Écrire « équipe motivée » en force.
- S'arrêter à la matrice.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A SWOT is useful only once crossed. The matrix alone decorates a wall.
>
> **FR.** La SWOT n'est utile qu'une fois croisée. La matrice seule décore un mur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-015](GR-GEN-015.md) · Compare options before a decision · Comparer des options avant une décision
- [GR-TRN-009](../../19-Training-Education/prompts/GR-TRN-009.md) · Prepare for a job interview · Préparer un entretien d'embauche
- [GR-PBI-006](../../03-Power-BI/prompts/GR-PBI-006.md) · Connect two fact tables without distorting totals · Relier deux tables de faits sans fausser les totaux

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
