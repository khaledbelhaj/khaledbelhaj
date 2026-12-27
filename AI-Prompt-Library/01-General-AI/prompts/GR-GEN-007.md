# GR-GEN-007 · Turn technical text into plain language

### Transformer un texte technique en langage clair

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-007)

| Field | Value |
|---|---|
| **ID** | GR-GEN-007 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Make content clear to non-specialists without distorting it.

**FR.** Rendre un contenu compréhensible par un public non spécialiste sans le fausser.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT}}` | Document | Document | Annual report, 48 pages · Rapport annuel, 48 pages |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make content clear to non-specialists without distorting it.

# Data supplied
- Document: {{DOCUMENT}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. List the ideas that must be kept.
2. Rewrite with short sentences and common words.
3. Keep essential terms and explain them once.
4. Compare both versions and flag any loss of meaning.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Clear text, glossary of five words at most, possible losses.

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
Rendre un contenu compréhensible par un public non spécialiste sans le fausser.

# Données fournies
- Document : {{DOCUMENT}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Liste les idées à conserver absolument.
2. Réécris avec phrases courtes et mots courants.
3. Garde les termes indispensables et explique-les une fois.
4. Compare les deux versions et signale toute perte de sens.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Texte clair, glossaire de cinq mots au plus, pertes éventuelles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Clear text, glossary of five words at most, possible losses.

**FR.** Texte clair, glossaire de cinq mots au plus, pertes éventuelles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Impairment allowance": money set aside because a customer may not pay.

**FR.** « Provision pour dépréciation » : somme mise de côté car un client risque de ne pas payer.

## VALIDATION · VALIDATION

**EN.** Someone from the target audience repeats the essentials.

**FR.** Une personne du public visé redit l'essentiel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Simplifying until it is false.
- Removing conditions and exceptions.

**FR**

- Simplifier jusqu'à dire faux.
- Supprimer les conditions et exceptions.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Read it aloud. Where you catch your breath, cut the sentence.
>
> **FR.** Lisez à voix haute. Là où vous reprenez votre souffle, coupez la phrase.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PUB-001](../../24-Public-Sector/prompts/GR-PUB-001.md) · Rewrite an administrative letter in plain language · Réécrire un courrier administratif en langage clair
- [GR-PQ-015](../../05-Power-Query/prompts/GR-PQ-015.md) · Explain an inherited M query · Expliquer une requête M héritée
- [GR-HRM-007](../../11-Human-Resources/prompts/GR-HRM-007.md) · Write a clear, open job advert · Rédiger une offre d'emploi claire et ouverte

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
