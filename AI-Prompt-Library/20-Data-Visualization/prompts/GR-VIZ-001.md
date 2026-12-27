# GR-VIZ-001 · Audit a dashboard from a screenshot

### Auditer un tableau de bord à partir d'une capture

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-001)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-001 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Detect reading problems on a page from its image and propose ranked fixes.

**FR.** Détecter les problèmes de lecture d'une page à partir de son image et proposer des corrections classées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SCREENSHOT}}` | Screenshot | Capture d'écran | Attach the image without personal data · Joindre l'image sans données personnelles |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Detect reading problems on a page from its image and propose ranked fixes.

# Data supplied
- Screenshot: {{SCREENSHOT}}
- Target audience: {{TARGET_AUDIENCE}}
- Business questions: {{BUSINESS_QUESTIONS}}

# Method
1. First describe what you see in {{SCREENSHOT}}, without judging.
2. Say how long {{TARGET_AUDIENCE}} needs to find the answer to {{BUSINESS_QUESTIONS}}.
3. Assess hierarchy, chart choice, axes, colours, text, filters.
4. Suggest five fixes, from most to least useful.

# Rules
- Do not comment on an unreadable detail: flag it.
- Mask confidential data before sending the screenshot.
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Description, score on six criteria with visible evidence, five fixes.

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
Détecter les problèmes de lecture d'une page à partir de son image et proposer des corrections classées.

# Données fournies
- Capture d'écran : {{SCREENSHOT}}
- Public visé : {{TARGET_AUDIENCE}}
- Questions métier : {{BUSINESS_QUESTIONS}}

# Méthode
1. Décris d'abord ce que tu vois dans {{SCREENSHOT}}, sans juger.
2. Dis en combien de temps {{TARGET_AUDIENCE}} trouve la réponse à {{BUSINESS_QUESTIONS}}.
3. Évalue hiérarchie, choix des graphiques, axes, couleurs, texte, filtres.
4. Propose cinq corrections, de la plus utile à la moins utile.

# Règles
- Ne commente pas un détail illisible : signale-le.
- Masque les données confidentielles avant l'envoi de la capture.
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Description, note sur six critères avec preuve visible, cinq corrections.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Description, score on six criteria with visible evidence, five fixes.

**FR.** Description, note sur six critères avec preuve visible, cinq corrections.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Finding: 11 KPI cards of equal size. Effect: nothing stands out. Fix: one main card, three secondary, the rest on page 2.

**FR.** Constat : 11 cartes d'indicateurs de même taille. Effet : rien ne ressort. Correction : une carte principale, trois secondaires, le reste en page 2.

## VALIDATION · VALIDATION

**EN.** Show the page for five seconds to a user and ask what they remember.

**FR.** Montrez la page cinq secondes à un utilisateur et demandez ce qu'il a retenu.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Sending a blurry screenshot.
- Asking "does it look nice?" instead of giving the business question.

**FR**

- Envoyer une capture floue.
- Demander « c'est joli ? » au lieu de donner la question métier.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** First judge the sentence the page lets you say, then the colours.
>
> **FR.** Jugez d'abord la phrase que la page permet de dire, ensuite les couleurs.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-069](../../04-Excel/prompts/GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision
- [GR-PBI-002](../../03-Power-BI/prompts/GR-PBI-002.md) · Audit a model's relationships · Auditer les relations d'un modèle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
