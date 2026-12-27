# GR-VIZ-015 · Create SVG visuals with DAX

### Créer des visuels SVG avec DAX

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-015)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-015 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Show a sparkline or gauge inside a table without a custom visual.

**FR.** Afficher une mini-courbe ou une jauge dans un tableau, sans visuel personnalisé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{VISUAL_DESCRIPTION}}` | Visual description | Description du visuel | Pie chart of 9 regions · Camembert de 9 régions |
| `{{THEME_COLORS}}` | Theme colours | Couleurs du thème | #071426, #D4AF37, #5AA9E6 · #071426, #D4AF37, #5AA9E6 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show a sparkline or gauge inside a table without a custom visual.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Visual description: {{VISUAL_DESCRIPTION}}
- Theme colours: {{THEME_COLORS}}

# Method
1. Choose the useful shape for {{VISUAL_DESCRIPTION}}: bar, bullet, gauge or line.
2. Write the DAX measure returning `data:image/svg+xml;utf8,` followed by the SVG, using {{BASE_MEASURE}}.
3. Escape the # character in colours as %23.
4. Handle null, negative and overflow values.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Commented measure, "Image URL" setting, tests.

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
Afficher une mini-courbe ou une jauge dans un tableau, sans visuel personnalisé.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Description du visuel : {{VISUAL_DESCRIPTION}}
- Couleurs du thème : {{THEME_COLORS}}

# Méthode
1. Choisis la forme utile pour {{VISUAL_DESCRIPTION}} : barre, puce, jauge ou courbe.
2. Écris la mesure DAX qui renvoie `data:image/svg+xml;utf8,` suivi du SVG, avec {{BASE_MEASURE}}.
3. Échappe le caractère # des couleurs en %23.
4. Prévois valeur nulle, négative et dépassement.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Mesure commentée, réglage « URL de l'image », tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Commented measure, "Image URL" setting, tests.

**FR.** Mesure commentée, réglage « URL de l'image », tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='12'><rect width='" & ROUND(MIN(1, [Rate]) * 100, 0) & "' height='12' fill='%23D4AF37'/></svg>"`

**FR.** `"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='12'><rect width='" & ROUND(MIN(1, [Rate]) * 100, 0) & "' height='12' fill='%23D4AF37'/></svg>"`

## VALIDATION · VALIDATION

**EN.** Test 0%, 50%, 100% and 130%.

**FR.** Testez 0 %, 50 %, 100 % et 130 %.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting the "Image URL" data category.
- Leaving a decimal comma inside the SVG.

**FR**

- Oublier la catégorie de données « URL de l'image ».
- Laisser une virgule décimale dans le SVG.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep the numeric value next to it. A gauge alone cannot be read by any screen reader.
>
> **FR.** Gardez la valeur chiffrée à côté. Une jauge seule n'est lisible par aucun lecteur d'écran.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-026](../../06-DAX/prompts/GR-DAX-026.md) · Write DAX control queries · Écrire des requêtes DAX de contrôle
- [GR-DAX-001](../../06-DAX/prompts/GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests
- [GR-DAX-016](../../06-DAX/prompts/GR-DAX-016.md) · Make titles and measures dynamic · Rendre les titres et mesures dynamiques

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
