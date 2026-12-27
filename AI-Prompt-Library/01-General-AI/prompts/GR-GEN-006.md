# GR-GEN-006 · Query several documents at once

### Interroger plusieurs documents à la fois

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-006)

| Field | Value |
|---|---|
| **ID** | GR-GEN-006 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Cross several files to answer a question without mixing them up.

**FR.** Croiser plusieurs fichiers pour répondre à une question, sans les mélanger.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT_LIST}}` | Documents | Documents | Guide 2025.pdf, March note.docx · Guide 2025.pdf, Note mars.docx |
| `{{RESEARCH_QUESTION}}` | Research question | Question de recherche | Which notice period applies? · Quel délai de préavis s'applique ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Cross several files to answer a question without mixing them up.

# Data supplied
- Documents: {{DOCUMENT_LIST}}
- Research question: {{RESEARCH_QUESTION}}

# Method
1. Introduce each document: type, date, author, reliability.
2. Answer {{RESEARCH_QUESTION}} quoting document and passage.
3. Build the table of agreements and contradictions.
4. State which document prevails and why.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheets, sourced answer, matrix, remaining question.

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
Croiser plusieurs fichiers pour répondre à une question, sans les mélanger.

# Données fournies
- Documents : {{DOCUMENT_LIST}}
- Question de recherche : {{RESEARCH_QUESTION}}

# Méthode
1. Présente chaque document : type, date, auteur, fiabilité.
2. Réponds à {{RESEARCH_QUESTION}} en citant document et passage.
3. Construis le tableau des accords et contradictions.
4. Indique quel document fait foi et pourquoi.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiches, réponse citée, matrice, question restante.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheets, sourced answer, matrix, remaining question.

**FR.** Fiches, réponse citée, matrice, question restante.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 2023 procedure: 5 days. 2025 memo: 3 days. The memo, newer and signed, applies.

**FR.** Procédure de 2023 : 5 jours. Note de 2025 : 3 jours. La note, plus récente et signée, s'applique.

## VALIDATION · VALIDATION

**EN.** Ask for information present in a single file.

**FR.** Demandez une information présente dans un seul fichier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Attaching two versions of the same document without saying so.
- Accepting an answer without a file name.

**FR**

- Joindre deux versions du même document sans le dire.
- Accepter une réponse sans nom de fichier.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Name files clearly before attaching them. AI reads names too.
>
> **FR.** Nommez les fichiers clairement avant de les joindre. L'IA lit aussi les noms.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-009](../../15-Microsoft-Copilot/prompts/GR-COP-009.md) · Find information across the company · Retrouver une information dans l'entreprise
- [GR-GEN-001](GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision
- [GR-ADV-001](../../27-Advanced-Use-Cases/prompts/GR-ADV-001.md) · Build a question-answering base over documents · Construire une base de questions et réponses sur documents

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
