# GR-VIZ-007 · Create useful report page tooltips

### Créer des infobulles de page utiles

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-007)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-007 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Add context on hover without crowding the page.

**FR.** Ajouter le contexte au survol sans alourdir la page.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VISUAL_DESCRIPTION}}` | Visual description | Description du visuel | Pie chart of 9 regions · Camembert de 9 régions |
| `{{AVAILABLE_KPIS}}` | Available indicators | Indicateurs disponibles | Sales, margin, response time · Ventes, marge, délai de réponse |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Add context on hover without crowding the page.

# Data supplied
- Visual description: {{VISUAL_DESCRIPTION}}
- Available indicators: {{AVAILABLE_KPIS}}

# Method
1. Guess the question a reader has in front of {{VISUAL_DESCRIPTION}}.
2. Pick at most three items of {{AVAILABLE_KPIS}} to answer it.
3. Describe the tooltip page: size, content, passed fields.
4. Plan a keyboard and touch alternative, where hover does not exist.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mock-up, fields, settings, no-hover alternative.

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
Ajouter le contexte au survol sans alourdir la page.

# Données fournies
- Description du visuel : {{VISUAL_DESCRIPTION}}
- Indicateurs disponibles : {{AVAILABLE_KPIS}}

# Méthode
1. Devine la question que se pose le lecteur devant {{VISUAL_DESCRIPTION}}.
2. Choisis au plus trois éléments de {{AVAILABLE_KPIS}} pour y répondre.
3. Décris la page d'infobulle : taille, contenu, champs transmis.
4. Prévois une solution au clavier et au tactile, où le survol n'existe pas.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Maquette, champs, réglages, solution sans survol.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mock-up, fields, settings, no-hover alternative.

**FR.** Maquette, champs, réglages, solution sans survol.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Hovering over a month: three biggest increases, number of working days, manager's comment.

**FR.** Survol d'un mois : trois plus fortes hausses, nombre de jours ouvrés, commentaire du responsable.

## VALIDATION · VALIDATION

**EN.** Essential information remains visible without hovering.

**FR.** L'information essentielle reste visible sans survol.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Hiding an essential figure in the tooltip.
- Putting a twenty-row table in it.

**FR**

- Cacher un chiffre indispensable dans l'infobulle.
- Y mettre un tableau de vingt lignes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The tooltip answers "why?". The visual has already answered "how much?".
>
> **FR.** L'infobulle répond à « pourquoi ? ». Le visuel a déjà répondu à « combien ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-002](GR-VIZ-002.md) · Design a dashboard for one specific meeting · Concevoir un tableau de bord pour une réunion précise
- [GR-VIZ-009](GR-VIZ-009.md) · Check a report's accessibility · Vérifier l'accessibilité d'un rapport
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
