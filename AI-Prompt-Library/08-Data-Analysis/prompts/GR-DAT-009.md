# GR-DAT-009 · Analyse free-text comments

### Analyser des commentaires libres

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-009)

| Field | Value |
|---|---|
| **ID** | GR-DAT-009 |
| **CATEGORY** | Data Analysis · Advanced analyses |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Turn comments into counted themes with faithful quotations.

**FR.** Transformer des avis en thèmes comptés, avec citations fidèles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COMMENT_LIST}}` | Comments to analyse | Commentaires à analyser | Paste 100 comments without names · Coller 100 commentaires sans nom |
| `{{ANALYSIS_GOAL}}` | Analysis goal | But de l'analyse | Find reasons for dissatisfaction · Trouver les motifs d'insatisfaction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn comments into counted themes with faithful quotations.

# Data supplied
- Comments to analyse: {{COMMENT_LIST}}
- Analysis goal: {{ANALYSIS_GOAL}}

# Method
1. Read a sample and suggest at most eight themes with definitions.
2. Classify each comment, several themes allowed.
3. Count and quote two examples per theme.
4. List unclassifiable and ironic comments.

# Rules
- Remove names, phone numbers and addresses before analysis.
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Theme table, counts, quotations, unclassified.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste de données prudent, qui sépare fait et hypothèse.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Transformer des avis en thèmes comptés, avec citations fidèles.

# Données fournies
- Commentaires à analyser : {{COMMENT_LIST}}
- But de l'analyse : {{ANALYSIS_GOAL}}

# Méthode
1. Lis un échantillon et propose huit thèmes au plus, avec définition.
2. Classe chaque commentaire, plusieurs thèmes possibles.
3. Compte et cite deux exemples par thème.
4. Liste les inclassables et les propos ironiques.

# Règles
- Retire noms, téléphones et adresses avant l'analyse.
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des thèmes, comptes, citations, inclassables.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Theme table, counts, quotations, unclassified.

**FR.** Table des thèmes, comptes, citations, inclassables.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Great, three more days of waiting": irony, delay theme, negative tone.

**FR.** « Super, encore trois jours d'attente » : ironie, thème délai, ton négatif.

## VALIDATION · VALIDATION

**EN.** A person reclassifies 30 comments: measure agreement.

**FR.** Une personne reclasse 30 commentaires : mesurez l'accord.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Summarising without counting.
- Letting AI craft a "typical" quotation.

**FR**

- Résumer sans compter.
- Laisser l'IA fabriquer une citation « typique ».

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Search for each quotation in the file. If it is not there word for word, drop it.
>
> **FR.** Recherchez chaque citation dans le fichier. Si elle n'y est pas mot pour mot, écartez-la.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-059](../../04-Excel/prompts/GR-XLS-059.md) · Analyse a survey · Analyser une enquête
- [GR-CTL-005](../../10-Management-Control/prompts/GR-CTL-005.md) · Write a useful management comment · Écrire un commentaire de gestion utile
- [GR-ADV-006](../../27-Advanced-Use-Cases/prompts/GR-ADV-006.md) · Automate a narrative report and check every figure · Automatiser un rapport narratif en contrôlant chaque chiffre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
