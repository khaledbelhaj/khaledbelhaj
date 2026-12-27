# GR-XPB-050 · Design a roadmap for an Excel-born data team

### Concevoir la feuille de route d'une équipe data issue d'Excel

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-050)

| Field | Value |
|---|---|
| **ID** | GR-XPB-050 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Move a spreadsheet team to a platform at its own pace.

**FR.** Faire évoluer une équipe de tableurs vers une plateforme, à son rythme.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{WORKBOOK_INVENTORY}}` | Workbook inventory | Inventaire des classeurs | file;author;size;use · fichier;auteur;taille;usage |
| `{{LICENSING_CONTEXT}}` | Available licences | Licences disponibles | 12 Pro licences, no capacity · 12 licences Pro, aucune capacité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move a spreadsheet team to a platform at its own pace.

# Data supplied
- Team skills: {{TEAM_SKILLS}}
- Workbook inventory: {{WORKBOOK_INVENTORY}}
- Available licences: {{LICENSING_CONTEXT}}

# Method
1. Describe the current situation without judgement.
2. Define three stages with proof of passage.
3. Match skills, tools and a pilot report to each stage.
4. Flag what to refuse at the start.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three-stage roadmap, proofs, time budget, refusals.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Faire évoluer une équipe de tableurs vers une plateforme, à son rythme.

# Données fournies
- Compétences de l'équipe : {{TEAM_SKILLS}}
- Inventaire des classeurs : {{WORKBOOK_INVENTORY}}
- Licences disponibles : {{LICENSING_CONTEXT}}

# Méthode
1. Décris la situation actuelle sans jugement.
2. Définis trois paliers avec une preuve de passage.
3. Associe compétences, outils et rapport pilote à chaque palier.
4. Signale ce qu'il faut refuser au début.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Feuille de route en trois paliers, preuves, budget de temps, refus.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three-stage roadmap, proofs, time budget, refusals.

**FR.** Feuille de route en trois paliers, preuves, budget de temps, refus.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Stage 1, three months: named tables and Power Query on two reports. Proof: no copy-paste.

**FR.** Palier 1, trois mois : tableaux nommés et Power Query sur deux reportings. Preuve : zéro copier-coller.

## VALIDATION · VALIDATION

**EN.** The next stage starts only with proof of the previous one.

**FR.** Le palier suivant ne démarre qu'avec la preuve du précédent.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting by buying a platform.
- Training without a real project.

**FR**

- Commencer par l'achat d'une plateforme.
- Former sans projet réel.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The first success should save time for the most doubtful person.
>
> **FR.** Le premier succès doit faire gagner du temps à celui qui doute le plus.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-022](../../20-Data-Visualization/prompts/GR-VIZ-022.md) · Create a Power BI design system · Créer un système de design pour Power BI
- [GR-PBI-028](../../03-Power-BI/prompts/GR-PBI-028.md) · Plan the move to PBIP and Git · Planifier la migration vers PBIP et Git
- [GR-CTL-013](../../10-Management-Control/prompts/GR-CTL-013.md) · Design a management dashboard · Concevoir un tableau de bord de gestion

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
