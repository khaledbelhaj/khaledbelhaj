# GR-COP-009 · Find information across the company

### Retrouver une information dans l'entreprise

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-009)

| Field | Value |
|---|---|
| **ID** | GR-COP-009 |
| **CATEGORY** | Microsoft Copilot · Work with your company data |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Ask Copilot a question while limiting sources and period.

**FR.** Poser une question à Copilot en limitant sources et période.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{RESEARCH_QUESTION}}` | Research question | Question de recherche | Which notice period applies? · Quel délai de préavis s'applique ? |
| `{{DOCUMENT_LIST}}` | Documents | Documents | Guide 2025.pdf, March note.docx · Guide 2025.pdf, Note mars.docx |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Ask Copilot a question while limiting sources and period.

# Data supplied
- Research question: {{RESEARCH_QUESTION}}
- Documents: {{DOCUMENT_LIST}}
- Period: {{DATE_RANGE}}

# Method
1. Look for the answer to {{RESEARCH_QUESTION}} in {{DOCUMENT_LIST}}.
2. Keep items from {{DATE_RANGE}}.
3. Give file, author and date for each fact.
4. Flag contradictory versions.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Short answer, source table, contradictions, gaps.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Poser une question à Copilot en limitant sources et période.

# Données fournies
- Question de recherche : {{RESEARCH_QUESTION}}
- Documents : {{DOCUMENT_LIST}}
- Période : {{DATE_RANGE}}

# Méthode
1. Cherche la réponse à {{RESEARCH_QUESTION}} dans {{DOCUMENT_LIST}}.
2. Garde les éléments de {{DATE_RANGE}}.
3. Donne pour chaque fait le fichier, l'auteur et la date.
4. Signale les versions contradictoires.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Réponse courte, tableau des sources, contradictions, manques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Short answer, source table, contradictions, gaps.

**FR.** Réponse courte, tableau des sources, contradictions, manques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Two periods found: 30 days (contract, 2024) and 45 days (amendment, 2025). The amendment is newer.

**FR.** Deux délais trouvés : 30 jours (contrat, 2024) et 45 jours (avenant, 2025). L'avenant est plus récent.

## VALIDATION · VALIDATION

**EN.** Open the most recent source.

**FR.** Ouvrez la source la plus récente.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Believing "nothing found" means "does not exist".
- Sharing an answer drawn from a restricted file.

**FR**

- Croire que « rien trouvé » veut dire « n'existe pas ».
- Partager une réponse issue d'un fichier restreint.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If Copilot shows a file you should not see, report the permission, not Copilot.
>
> **FR.** Si Copilot montre un fichier que vous ne devriez pas voir, signalez le droit, pas Copilot.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-005](../../01-General-AI/prompts/GR-GEN-005.md) · Run verifiable desk research · Mener une recherche documentaire vérifiable
- [GR-GEN-006](../../01-General-AI/prompts/GR-GEN-006.md) · Query several documents at once · Interroger plusieurs documents à la fois
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
