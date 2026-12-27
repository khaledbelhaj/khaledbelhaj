# GR-VIZ-018 · Write a report's microcopy

### Rédiger les textes d'un rapport

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-018)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-018 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Write clear titles, tooltips, empty states and source notes.

**FR.** Écrire titres, infobulles, messages vides et notes de source clairs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VISUAL_LIST}}` | Visual list | Liste des visuels | 4 cards, 1 line chart, 1 matrix · 4 cartes, 1 courbe, 1 matrice |
| `{{REPORT_LANGUAGE}}` | Report language | Langue du rapport | English · Français |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write clear titles, tooltips, empty states and source notes.

# Data supplied
- Visual list: {{VISUAL_LIST}}
- Report language: {{REPORT_LANGUAGE}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. For each item in {{VISUAL_LIST}} write: title, reading note, message when there is no data.
2. Use the words of {{TARGET_AUDIENCE}}.
3. Write the source note: origin, date, scope.
4. Standardise units and abbreviations in {{REPORT_LANGUAGE}}.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of item, text type, final text.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Écrire titres, infobulles, messages vides et notes de source clairs.

# Données fournies
- Liste des visuels : {{VISUAL_LIST}}
- Langue du rapport : {{REPORT_LANGUAGE}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Rédige pour chaque élément de {{VISUAL_LIST}} : titre, note de lecture, message quand il n'y a pas de données.
2. Utilise les mots de {{TARGET_AUDIENCE}}.
3. Écris la note de source : origine, date, périmètre.
4. Uniformise unités et abréviations en {{REPORT_LANGUAGE}}.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau élément, type de texte, texte final.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of item, text type, final text.

**FR.** Tableau élément, type de texte, texte final.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Empty: "No delivery that day. Choose another date." instead of "(Blank)".

**FR.** Vide : « Aucune livraison ce jour-là. Choisissez une autre date. » plutôt que « (Vide) ».

## VALIDATION · VALIDATION

**EN.** A newcomer understands each text without a glossary.

**FR.** Un nouvel arrivant comprend chaque texte sans glossaire.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping technical field names.
- Writing five-line notes.

**FR**

- Garder les noms de champs techniques.
- Écrire des notes de cinq lignes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The data date is the most-read text. Always put it in the same place.
>
> **FR.** La date des données est le texte le plus lu. Placez-la toujours au même endroit.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-016](../../06-DAX/prompts/GR-DAX-016.md) · Make titles and measures dynamic · Rendre les titres et mesures dynamiques
- [GR-XLS-081](../../04-Excel/prompts/GR-XLS-081.md) · Format a table for management · Mettre en forme un tableau pour la direction
- [GR-GEN-007](../../01-General-AI/prompts/GR-GEN-007.md) · Turn technical text into plain language · Transformer un texte technique en langage clair

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
