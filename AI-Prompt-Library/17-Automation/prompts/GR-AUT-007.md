# GR-AUT-007 · Automate report generation per customer

### Automatiser la génération de rapports par client

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-007)

| Field | Value |
|---|---|
| **ID** | GR-AUT-007 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Produce one file per customer from a template without mixing data.

**FR.** Produire un fichier par client à partir d'un modèle, sans mélange de données.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_LAYOUT}}` | Report layout | Disposition du rapport | Title, 4 cards, 2 charts, 1 table · Titre, 4 cartes, 2 graphiques, 1 tableau |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce one file per customer from a template without mixing data.

# Data supplied
- Report layout: {{REPORT_LAYOUT}}
- Table structure: {{TABLE_STRUCTURE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Define the template and split key.
2. Write the macro that filters, copies, names and saves.
3. Add a check proving that a file contains a single customer.
4. Produce a log of created files.

# Rules
- The "one customer per file" check is mandatory before sending.
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Code, naming rule, check, log.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es développeur bureautique prudent, qui teste sur une copie.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Produire un fichier par client à partir d'un modèle, sans mélange de données.

# Données fournies
- Disposition du rapport : {{REPORT_LAYOUT}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis le modèle et la clé de découpage.
2. Écris la macro qui filtre, copie, nomme et enregistre.
3. Ajoute un contrôle qui prouve qu'un fichier ne contient qu'un client.
4. Produis un journal des fichiers créés.

# Règles
- Le contrôle « un seul client par fichier » est obligatoire avant tout envoi.
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code, règle de nommage, contrôle, journal.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Code, naming rule, check, log.

**FR.** Code, règle de nommage, contrôle, journal.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Log: C007, 14 rows, 21,480, "C007_2025-12.xlsx", check OK.

**FR.** Journal : C007, 14 lignes, 21 480, « C007_2025-12.xlsx », contrôle OK.

## VALIDATION · VALIDATION

**EN.** Sum of files = source total.

**FR.** Somme des fichiers = total de la source.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Leaving a slicer or PivotTable cache containing every customer.
- Overwriting last month's files.

**FR**

- Laisser un segment ou un cache de tableau croisé contenant tous les clients.
- Écraser les fichiers du mois précédent.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A copied PivotTable carries the whole dataset with it. Paste values.
>
> **FR.** Un tableau croisé copié emporte toute la base avec lui. Collez les valeurs.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-003](../../18-Power-Automate/prompts/GR-PAU-003.md) · Process files dropped in a folder · Traiter les fichiers déposés dans un dossier
- [GR-XPB-035](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-035.md) · Version files and rules · Versionner les fichiers et les règles
- [GR-XPB-044](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-044.md) · Automate the collection of Excel files · Automatiser la collecte de fichiers Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
