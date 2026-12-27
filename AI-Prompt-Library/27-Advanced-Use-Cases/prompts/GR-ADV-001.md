# GR-ADV-001 · Build a question-answering base over documents

### Construire une base de questions et réponses sur documents

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-001)

| Field | Value |
|---|---|
| **ID** | GR-ADV-001 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Design an assistant answering from documents, with citations.

**FR.** Concevoir un assistant qui répond à partir de documents, avec citations.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT_LIST}}` | Documents | Documents | Guide 2025.pdf, March note.docx · Guide 2025.pdf, Note mars.docx |
| `{{USER_QUESTIONS}}` | User questions | Questions des utilisateurs | How much did we sell in March? · Combien avons-nous vendu en mars ? |
| `{{ACCESS_RULES}}` | Access rules | Règles d'accès | Each region sees only its own sales · Chaque région ne voit que ses ventes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Design an assistant answering from documents, with citations.

# Data supplied
- Documents: {{DOCUMENT_LIST}}
- User questions: {{USER_QUESTIONS}}
- Access rules: {{ACCESS_RULES}}

# Method
1. Sort documents: current, duplicate, contradictory, forbidden.
2. Suggest splitting, metadata and rights rule.
3. Write answer instructions with mandatory citation.
4. Create twenty test questions, five without an answer.

# Rules
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sorted inventory, architecture, instructions, test set.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es ingénieur IA appliquée qui mesure avant de déployer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Concevoir un assistant qui répond à partir de documents, avec citations.

# Données fournies
- Documents : {{DOCUMENT_LIST}}
- Questions des utilisateurs : {{USER_QUESTIONS}}
- Règles d'accès : {{ACCESS_RULES}}

# Méthode
1. Trie les documents : à jour, doublon, contradictoire, interdit.
2. Propose découpage, métadonnées et règle de droits.
3. Écris les instructions de réponse avec citation obligatoire.
4. Crée vingt questions de test, dont cinq sans réponse.

# Règles
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Inventaire trié, architecture, instructions, jeu de test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sorted inventory, architecture, instructions, test set.

**FR.** Inventaire trié, architecture, instructions, jeu de test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 140 documents, 31 outdated ones to remove before any indexing.

**FR.** 140 documents, 31 périmés à retirer avant toute indexation.

## VALIDATION · VALIDATION

**EN.** The five unanswerable questions get "not found".

**FR.** Les cinq questions sans réponse obtiennent « non trouvé ».

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Indexing the whole shared drive.
- Forgetting that the assistant inherits poorly set access rights.

**FR**

- Indexer tout le disque partagé.
- Oublier que l'assistant hérite des droits d'accès mal réglés.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Cleaning the documents matters more than the choice of model.
>
> **FR.** Le ménage dans les documents compte plus que le choix du modèle.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-011](../../15-Microsoft-Copilot/prompts/GR-COP-011.md) · Write instructions for a Copilot Studio agent · Écrire les instructions d'un agent Copilot Studio
- [GR-ENG-017](../../02-Prompt-Engineering/prompts/GR-ENG-017.md) · Write lasting system instructions · Écrire des instructions système durables
- [GR-GEN-006](../../01-General-AI/prompts/GR-GEN-006.md) · Query several documents at once · Interroger plusieurs documents à la fois

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
