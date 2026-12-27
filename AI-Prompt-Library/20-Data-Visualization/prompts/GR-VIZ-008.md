# GR-VIZ-008 · Adapt a report to the phone

### Adapter un rapport au téléphone

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-008)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-008 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Choose what deserves to be seen on mobile and in which order.

**FR.** Choisir ce qui mérite d'être vu sur mobile et comment l'ordonner.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VISUAL_LIST}}` | Visual list | Liste des visuels | 4 cards, 1 line chart, 1 matrix · 4 cartes, 1 courbe, 1 matrice |
| `{{USAGE_SITUATION}}` | Situation of use | Situation d'usage | Every Monday, for the 9 am meeting · Chaque lundi, pour la réunion de 9 h |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose what deserves to be seen on mobile and in which order.

# Data supplied
- Visual list: {{VISUAL_LIST}}
- Situation of use: {{USAGE_SITUATION}}

# Method
1. Describe what the person is doing during {{USAGE_SITUATION}}.
2. Keep the items in {{VISUAL_LIST}} that help at that moment.
3. Order them in one column and set their height.
4. Replace wide tables and small slicers.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Block order, removed items, replacements.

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
Choisir ce qui mérite d'être vu sur mobile et comment l'ordonner.

# Données fournies
- Liste des visuels : {{VISUAL_LIST}}
- Situation d'usage : {{USAGE_SITUATION}}

# Méthode
1. Décris ce que fait la personne pendant {{USAGE_SITUATION}}.
2. Garde dans {{VISUAL_LIST}} les éléments utiles à ce moment.
3. Ordonne-les en une colonne et fixe leur hauteur.
4. Remplace les tableaux larges et les petits segments.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Ordre des blocs, éléments retirés, remplacements.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Block order, removed items, replacements.

**FR.** Ordre des blocs, éléments retirés, remplacements.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Warehouse manager at the dock: today's delays, three critical deliveries, call button. The yearly chart is removed.

**FR.** Responsable de dépôt devant le quai : retard du jour, trois livraisons critiques, bouton d'appel. Le graphique annuel est retiré.

## VALIDATION · VALIDATION

**EN.** Read the page at arm's length, with one hand.

**FR.** Lisez la page à bout de bras, d'une seule main.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Shrinking the whole desktop page.
- Keeping 12-pixel slicers.

**FR**

- Reprendre toute la page de bureau en plus petit.
- Garder des segments de 12 pixels.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Mobile is for acting, desktop for understanding. Do not ask one screen to do both.
>
> **FR.** Le mobile sert à agir, le bureau à comprendre. Ne faites pas faire les deux au même écran.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-006](../../17-Automation/prompts/GR-AUT-006.md) · Convert a macro into an Office Script · Convertir une macro en Office Script
- [GR-XLS-078](../../04-Excel/prompts/GR-XLS-078.md) · Adapt a workbook to an older Excel version · Adapter un classeur à une ancienne version d'Excel
- [GR-PBI-030](../../03-Power-BI/prompts/GR-PBI-030.md) · Measure real report usage · Mesurer l'usage réel des rapports

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
