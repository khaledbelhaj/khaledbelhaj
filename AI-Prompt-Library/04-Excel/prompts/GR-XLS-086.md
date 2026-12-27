# GR-XLS-086 · Create Excel charts that update themselves

### Créer des graphiques Excel qui se mettent à jour

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-086)

| Field | Value |
|---|---|
| **ID** | GR-XLS-086 |
| **CATEGORY** | Excel · Reporting and Copilot |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Build a dynamic chart whose title and range follow the data.

**FR.** Construire un graphique dynamique dont le titre et la plage suivent les données.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build a dynamic chart whose title and range follow the data.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Business questions: {{BUSINESS_QUESTIONS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Choose the chart for {{BUSINESS_QUESTIONS}}.
2. Base the range on a structured table or a defined name.
3. Link the title to a calculated cell.
4. Give axis, label and empty-cell settings.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Steps, title formula, settings.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Construire un graphique dynamique dont le titre et la plage suivent les données.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Questions métier : {{BUSINESS_QUESTIONS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Choisis le graphique pour {{BUSINESS_QUESTIONS}}.
2. Base la plage sur un tableau structuré ou un nom défini.
3. Relie le titre à une cellule calculée.
4. Donne les réglages d'axe, d'étiquettes et de cellules vides.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étapes, formule du titre, réglages.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Steps, title formula, settings.

**FR.** Étapes, formule du titre, réglages.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Title: `="Delays: "&TEXT(B2,"0%")&" in "&C2`, then click the title and type `=Sheet1!$H$1`.

**FR.** Titre : `="Retards : "&TEXTE(B2;"0 %")&" en "&C2`, puis cliquer sur le titre et taper `=Feuil1!$H$1`.

## VALIDATION · VALIDATION

**EN.** Add a month: line and title follow.

**FR.** Ajoutez un mois : courbe et titre suivent.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using a dynamic range directly in the series: go through a name.
- Letting future months drop to zero.

**FR**

- Utiliser une plage dynamique directement dans la série : passez par un nom.
- Laisser les mois futurs tomber à zéro.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| TEXT | TEXTE | Excel 2016 or earlier | Available · Disponible |
| NA | NA | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** NA() in a series makes a clean gap. A zero makes an imaginary fall.
>
> **FR.** NA() dans une série crée un vide propre. Un zéro crée une chute imaginaire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-003](../../20-Data-Visualization/prompts/GR-VIZ-003.md) · Choose the right chart for a question · Choisir le bon graphique pour une question
- [GR-DAX-016](../../06-DAX/prompts/GR-DAX-016.md) · Make titles and measures dynamic · Rendre les titres et mesures dynamiques
- [GR-DAX-018](../../06-DAX/prompts/GR-DAX-018.md) · Use field parameters · Exploiter les paramètres de champs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
