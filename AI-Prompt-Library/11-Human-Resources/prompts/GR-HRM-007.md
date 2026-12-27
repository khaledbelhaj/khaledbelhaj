# GR-HRM-007 · Write a clear, open job advert

### Rédiger une offre d'emploi claire et ouverte

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-007)

| Field | Value |
|---|---|
| **ID** | GR-HRM-007 |
| **CATEGORY** | Human Resources · Act and support |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Describe a real job with useful requirements and no excluding language.

**FR.** Décrire un poste réel avec des exigences utiles et sans langage excluant.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{JOB_DESCRIPTION}}` | Job description | Description du poste | Data analyst, team of 4 · Analyste de données, équipe de 4 |
| `{{ORGANIZATION_CONTEXT}}` | Organisation context | Contexte de l'organisation | 160 people, three sites · 160 personnes, trois sites |
| `{{PAY_RANGE}}` | Pay range | Fourchette de rémunération | To be completed with the approved range · À compléter avec la fourchette validée |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Describe a real job with useful requirements and no excluding language.

# Data supplied
- Job description: {{JOB_DESCRIPTION}}
- Organisation context: {{ORGANIZATION_CONTEXT}}
- Pay range: {{PAY_RANGE}}

# Method
1. Describe a typical week.
2. Separate essential from learnable.
3. Remove clichés and words that exclude without reason.
4. State steps, timing and conditions.

# Rules
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
300-word advert, list of changes, points to confirm.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable RH attentif à l'équité et à la confidentialité.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Décrire un poste réel avec des exigences utiles et sans langage excluant.

# Données fournies
- Description du poste : {{JOB_DESCRIPTION}}
- Contexte de l'organisation : {{ORGANIZATION_CONTEXT}}
- Fourchette de rémunération : {{PAY_RANGE}}

# Méthode
1. Décris une semaine type.
2. Sépare indispensable et apprenable.
3. Retire clichés et mots qui écartent sans raison.
4. Présente étapes, délais et conditions.

# Règles
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Offre de 300 mots, liste des changements, points à confirmer.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** 300-word advert, list of changes, points to confirm.

**FR.** Offre de 300 mots, liste des changements, points à confirmer.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Excel rockstar" becomes "you build pivot tables and check your totals".

**FR.** « Rockstar d'Excel » devient « vous construisez des tableaux croisés et vérifiez vos totaux ».

## VALIDATION · VALIDATION

**EN.** A team member recognises their job.

**FR.** Un membre de l'équipe reconnaît son métier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for ten years on a five-year-old tool.
- Promising "a big family".

**FR**

- Demander dix ans sur un outil de cinq ans.
- Promettre « une grande famille ».

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** At most five essential requirements. Each extra line turns good candidates away.
>
> **FR.** Au plus cinq exigences indispensables. Chaque ligne de plus écarte de bons candidats.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-008](../../19-Training-Education/prompts/GR-TRN-008.md) · Improve a CV honestly · Améliorer un CV avec honnêteté
- [GR-GEN-007](../../01-General-AI/prompts/GR-GEN-007.md) · Turn technical text into plain language · Transformer un texte technique en langage clair
- [GR-TRN-009](../../19-Training-Education/prompts/GR-TRN-009.md) · Prepare for a job interview · Préparer un entretien d'embauche

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
