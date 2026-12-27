# GR-COP-002 · Turn a document into a PowerPoint deck

### Transformer un document en présentation PowerPoint

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-002)

| Field | Value |
|---|---|
| **ID** | GR-COP-002 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Create a short deck where every title carries a message.

**FR.** Créer une présentation courte dont chaque titre porte un message.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT}}` | Document | Document | Annual report, 48 pages · Rapport annuel, 48 pages |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{SLIDE_COUNT}}` | Number of slides | Nombre de diapositives | 8 · 8 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create a short deck where every title carries a message.

# Data supplied
- Document: {{DOCUMENT}}
- Target audience: {{TARGET_AUDIENCE}}
- Number of slides: {{SLIDE_COUNT}}

# Method
1. Extract the main message and three supporting ideas.
2. Limit to {{SLIDE_COUNT}} slides.
3. Write full-sentence titles, not topics.
4. Put details in the notes.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Slide outline, titles, short content, notes.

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
Créer une présentation courte dont chaque titre porte un message.

# Données fournies
- Document : {{DOCUMENT}}
- Public visé : {{TARGET_AUDIENCE}}
- Nombre de diapositives : {{SLIDE_COUNT}}

# Méthode
1. Extrais le message principal et trois idées d'appui.
2. Limite à {{SLIDE_COUNT}} diapositives.
3. Écris des titres complets, pas des thèmes.
4. Place les détails dans les commentaires.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan des diapositives, titres, contenu court, commentaires.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Slide outline, titles, short content, notes.

**FR.** Plan des diapositives, titres, contenu court, commentaires.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Title: "Advertising exceeds budget by 22,311", not "Marketing budget".

**FR.** Titre : « La publicité dépasse le budget de 22 311 », pas « Budget marketing ».

## VALIDATION · VALIDATION

**EN.** Read only the titles: does the story make sense?

**FR.** Lisez seulement les titres : l'histoire se comprend-elle ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping unrelated suggested images.
- Copying whole paragraphs.

**FR**

- Garder les images proposées sans rapport.
- Copier des paragraphes entiers.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Put the titles end to end. If they read as a text, the deck is ready.
>
> **FR.** Mettez les titres bout à bout. S'ils forment un texte, la présentation est prête.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-016](../../06-DAX/prompts/GR-DAX-016.md) · Make titles and measures dynamic · Rendre les titres et mesures dynamiques
- [GR-GEN-004](../../01-General-AI/prompts/GR-GEN-004.md) · Write minutes from rough notes · Rédiger un compte rendu à partir de notes
- [GR-VIZ-018](../../20-Data-Visualization/prompts/GR-VIZ-018.md) · Write a report's microcopy · Rédiger les textes d'un rapport

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
