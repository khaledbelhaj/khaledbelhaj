# GR-VIZ-004 · Generate an accessible Power BI JSON theme

### Générer un thème JSON Power BI accessible

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-004)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-004 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Get a valid theme in brand colours with sufficient contrast.

**FR.** Obtenir un thème valide aux couleurs de la marque, avec des contrastes suffisants.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BRAND_COLORS}}` | Brand colours | Couleurs de marque | #071426, #D4AF37 · #071426, #D4AF37 |
| `{{FONT_NAME}}` | Font | Police | Segoe UI · Segoe UI |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a valid theme in brand colours with sufficient contrast.

# Data supplied
- Brand colours: {{BRAND_COLORS}}
- Font: {{FONT_NAME}}

# Method
1. Build an eight-colour data palette from {{BRAND_COLORS}}.
2. Compute text-on-background and colour-on-background contrast.
3. Write the JSON: name, dataColors, background, foreground, tableAccent, textClasses with {{FONT_NAME}}.
4. Add good, neutral and bad colours readable by colour-blind people.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Import-ready JSON, contrast table, usage advice.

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
Obtenir un thème valide aux couleurs de la marque, avec des contrastes suffisants.

# Données fournies
- Couleurs de marque : {{BRAND_COLORS}}
- Police : {{FONT_NAME}}

# Méthode
1. Construis une palette de huit couleurs de données à partir de {{BRAND_COLORS}}.
2. Calcule le contraste texte sur fond et couleur sur fond.
3. Écris le JSON : name, dataColors, background, foreground, tableAccent, textClasses avec {{FONT_NAME}}.
4. Ajoute les couleurs bon, neutre, mauvais lisibles par un daltonien.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
JSON prêt à importer, tableau des contrastes, conseils d'usage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Import-ready JSON, contrast table, usage advice.

**FR.** JSON prêt à importer, tableau des contrastes, conseils d'usage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `{"name":"Gold Night","dataColors":["#D4AF37","#5AA9E6"],"background":"#071426","foreground":"#F3F6FB","tableAccent":"#D4AF37"}`

**FR.** `{"name":"Gold Night","dataColors":["#D4AF37","#5AA9E6"],"background":"#071426","foreground":"#F3F6FB","tableAccent":"#D4AF37"}`

## VALIDATION · VALIDATION

**EN.** Import the theme, then check contrast with a WCAG tool: 4.5 for text.

**FR.** Importez le thème, puis vérifiez les contrastes avec un outil WCAG : 4,5 pour le texte.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using the brand colour for every series.
- Opposing red and green without another cue.

**FR**

- Utiliser la couleur de marque pour toutes les séries.
- Opposer rouge et vert sans autre repère.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep gold for what matters. If it is everywhere, it signals nothing.
>
> **FR.** Réservez l'or à ce qui compte. S'il est partout, il ne signale plus rien.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-016](GR-VIZ-016.md) · Choose colours that carry meaning · Choisir des couleurs qui portent un sens
- [GR-VIZ-009](GR-VIZ-009.md) · Check a report's accessibility · Vérifier l'accessibilité d'un rapport
- [GR-PQ-004](../../05-Power-Query/prompts/GR-PQ-004.md) · Flatten nested JSON into tables · Déplier un fichier JSON imbriqué en tables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
