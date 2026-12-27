# GR-COP-001 · Draft a Word document from files

### Rédiger un document Word à partir de fichiers

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-001)

| Field | Value |
|---|---|
| **ID** | GR-COP-001 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Get a structured first draft in Word based on specific files.

**FR.** Obtenir dans Word un premier jet structuré, fondé sur des fichiers précis.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT_LIST}}` | Documents | Documents | Guide 2025.pdf, March note.docx · Guide 2025.pdf, Note mars.docx |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{KEY_OUTPUTS}}` | Key outputs | Résultats essentiels | Total margin, closing cash · Marge totale, trésorerie finale |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a structured first draft in Word based on specific files.

# Data supplied
- Documents: {{DOCUMENT_LIST}}
- Target audience: {{TARGET_AUDIENCE}}
- Key outputs: {{KEY_OUTPUTS}}

# Method
1. Use only {{DOCUMENT_LIST}} as sources.
2. Offer the outline first and wait for agreement.
3. Write with one idea per paragraph.
4. Flag missing information in brackets.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Approved outline, first draft, list of information to complete.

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
Obtenir dans Word un premier jet structuré, fondé sur des fichiers précis.

# Données fournies
- Documents : {{DOCUMENT_LIST}}
- Public visé : {{TARGET_AUDIENCE}}
- Résultats essentiels : {{KEY_OUTPUTS}}

# Méthode
1. Utilise seulement {{DOCUMENT_LIST}} comme sources.
2. Propose d'abord le plan et attends l'accord.
3. Rédige avec une idée par paragraphe.
4. Signale les informations absentes entre crochets.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan validé, premier jet, liste des informations à compléter.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Approved outline, first draft, list of information to complete.

**FR.** Plan validé, premier jet, liste des informations à compléter.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Two-page note from "Budget 2025.xlsx" and "March minutes.docx". Three brackets to fill in.

**FR.** Note de deux pages à partir de « Budget 2025.xlsx » et « Compte rendu mars.docx ». Trois crochets à remplir.

## VALIDATION · VALIDATION

**EN.** Open each quoted file and check three sentences.

**FR.** Ouvrez chaque fichier cité et contrôlez trois phrases.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking to "write a report" without a file.
- Leaving brackets in the sent version.

**FR**

- Demander « écris un rapport » sans fichier.
- Laisser les crochets dans la version envoyée.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Require the outline before the text. Fixing an outline takes a minute.
>
> **FR.** Exigez le plan avant le texte. Corriger un plan prend une minute.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-009](../../16-AI-Agents/prompts/GR-AGT-009.md) · Sales agent · Agent commercial
- [GR-COP-009](GR-COP-009.md) · Find information across the company · Retrouver une information dans l'entreprise
- [GR-AGT-005](../../16-AI-Agents/prompts/GR-AGT-005.md) · Accounting assistant agent · Agent assistant comptable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
