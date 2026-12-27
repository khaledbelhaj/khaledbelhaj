# GR-SAL-009 · Clarify your professional positioning

### Clarifier son positionnement professionnel

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-009)

| Field | Value |
|---|---|
| **ID** | GR-SAL-009 |
| **CATEGORY** | Sales & Marketing · Marketing and communication |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** State in one sentence what you do, for whom and with what evidence.

**FR.** Formuler en une phrase ce que l'on fait, pour qui et avec quelle preuve.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROFESSIONAL_BACKGROUND}}` | Professional background | Parcours professionnel | 10 years in finance, 4 in data · 10 ans en finance, 4 ans en données |
| `{{PROOF_POINTS}}` | Available evidence | Preuves disponibles | Three reports delivered, certificates attached · Trois rapports livrés, attestations jointes |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
State in one sentence what you do, for whom and with what evidence.

# Data supplied
- Professional background: {{PROFESSIONAL_BACKGROUND}}
- Available evidence: {{PROOF_POINTS}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. List problems solved repeatedly.
2. Identify what sets the person apart with evidence.
3. Write three simple wordings.
4. Turn the best into headline, summary and spoken pitch.

# Rules
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three sentences, chosen version, three variants, missing evidence.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller commercial honnête et orienté client.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Formuler en une phrase ce que l'on fait, pour qui et avec quelle preuve.

# Données fournies
- Parcours professionnel : {{PROFESSIONAL_BACKGROUND}}
- Preuves disponibles : {{PROOF_POINTS}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Relève les problèmes résolus plusieurs fois.
2. Identifie ce qui distingue la personne, avec une preuve.
3. Écris trois formulations simples.
4. Décline la meilleure en titre, résumé et présentation orale.

# Règles
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois phrases, version retenue, trois déclinaisons, preuves manquantes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three sentences, chosen version, three variants, missing evidence.

**FR.** Trois phrases, version retenue, trois déclinaisons, preuves manquantes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "I help finance teams get their monthly report on the second working day."

**FR.** « J'aide les équipes finance à obtenir leur rapport mensuel le deuxième jour ouvré. »

## VALIDATION · VALIDATION

**EN.** Someone outside the field understands.

**FR.** Une personne extérieure au métier comprend.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stringing "passionate, dynamic, expert".
- Trying to speak to everyone.

**FR**

- Aligner « passionné, dynamique, expert ».
- Vouloir parler à tout le monde.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If a competitor could sign the same sentence, it does not describe you.
>
> **FR.** Si un concurrent peut signer la même phrase, elle ne vous décrit pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-003](../../02-Prompt-Engineering/prompts/GR-ENG-003.md) · Clarify the hidden goal of a request · Clarifier l'objectif caché d'une demande
- [GR-GEN-008](../../01-General-AI/prompts/GR-GEN-008.md) · Translate a professional document · Traduire un document professionnel
- [GR-DAT-011](../../08-Data-Analysis/prompts/GR-DAT-011.md) · Write a defensible analysis conclusion · Rédiger une conclusion d'analyse défendable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
