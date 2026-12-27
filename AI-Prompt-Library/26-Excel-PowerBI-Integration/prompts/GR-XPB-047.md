# GR-XPB-047 · Create a switch guide for a migrated report

### Créer un guide de passage pour un rapport migré

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-047)

| Field | Value |
|---|---|
| **ID** | GR-XPB-047 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Show users where to find each piece of information.

**FR.** Montrer aux utilisateurs où retrouver chaque information.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_LAYOUT}}` | Report layout | Disposition du rapport | Title, 4 cards, 2 charts, 1 table · Titre, 4 cartes, 2 graphiques, 1 tableau |
| `{{PAGE_LIST}}` | Page list | Liste des pages | Summary, Customers, Products · Synthèse, Clients, Produits |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show users where to find each piece of information.

# Data supplied
- Report layout: {{REPORT_LAYOUT}}
- Page list: {{PAGE_LIST}}

# Method
1. Match each tab of the old file with a report page.
2. Explain what changed and why.
3. Show three useful actions: filter, see detail, export.
4. Give the contact and the old file's end date.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page guide, "before, now" table.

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
Montrer aux utilisateurs où retrouver chaque information.

# Données fournies
- Disposition du rapport : {{REPORT_LAYOUT}}
- Liste des pages : {{PAGE_LIST}}

# Méthode
1. Associe chaque onglet de l'ancien fichier à une page du rapport.
2. Explique ce qui a changé et pourquoi.
3. Montre trois gestes utiles : filtrer, voir le détail, exporter.
4. Donne le contact et la date d'arrêt de l'ancien fichier.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Guide d'une page, tableau « avant, maintenant ».

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page guide, "before, now" table.

**FR.** Guide d'une page, tableau « avant, maintenant ».

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Tab "Sales North": page "Sales", Region slicer on North.

**FR.** Onglet « Ventes Nord » : page « Ventes », segment Région sur North.

## VALIDATION · VALIDATION

**EN.** A user finds five items in five minutes.

**FR.** Un utilisateur retrouve cinq informations en cinq minutes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing ten pages of screenshots.
- Forgetting what has disappeared.

**FR**

- Écrire dix pages de captures.
- Oublier ce qui a disparu.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Put the new report's link on the first line of the old file.
>
> **FR.** Mettez le lien du nouveau rapport en première ligne de l'ancien fichier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-025](../../16-AI-Agents/prompts/GR-AGT-025.md) · Write an agent's user guide · Écrire le guide d'utilisation d'un agent
- [GR-XPB-004](GR-XPB-004.md) · Turn a monthly Excel report into a Power BI report · Faire d'un reporting mensuel Excel un rapport Power BI
- [GR-VIZ-022](../../20-Data-Visualization/prompts/GR-VIZ-022.md) · Create a Power BI design system · Créer un système de design pour Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
