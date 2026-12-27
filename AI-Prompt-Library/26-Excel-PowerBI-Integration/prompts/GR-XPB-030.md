# GR-XPB-030 · Replace fragile Excel links with a dataflow

### Remplacer des connexions Excel fragiles par un flux de données

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-030)

| Field | Value |
|---|---|
| **ID** | GR-XPB-030 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Share a single preparation between several reports and workbooks.

**FR.** Partager une préparation unique entre plusieurs rapports et classeurs.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{M_QUERY}}` | M query | Requête M | let Source = Csv.Document(...) in Source · let Source = Csv.Document(...) in Source |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{LICENSING_CONTEXT}}` | Available licences | Licences disponibles | 12 Pro licences, no capacity · 12 licences Pro, aucune capacité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Share a single preparation between several reports and workbooks.

# Data supplied
- M query: {{M_QUERY}}
- Report inventory: {{REPORT_INVENTORY}}
- Available licences: {{LICENSING_CONTEXT}}

# Method
1. Spot repeated preparations in {{REPORT_INVENTORY}}.
2. Decide whether a dataflow brings real gain.
3. Split: extraction, cleaning, ready tables.
4. Check licence, refresh and rights in Microsoft documentation.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagram, split, criteria, items to check.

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
Partager une préparation unique entre plusieurs rapports et classeurs.

# Données fournies
- Requête M : {{M_QUERY}}
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Licences disponibles : {{LICENSING_CONTEXT}}

# Méthode
1. Repère les préparations répétées dans {{REPORT_INVENTORY}}.
2. Décide si un flux de données apporte un vrai gain.
3. Découpe : extraction, nettoyage, tables prêtes.
4. Vérifie licence, actualisation et droits dans la documentation Microsoft.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma, découpage, critères, points à vérifier.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagram, split, criteria, items to check.

**FR.** Schéma, découpage, critères, points à vérifier.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** The "Customers" cleaning exists in seven reports with four variants. One dataflow, seven readers.

**FR.** Le nettoyage « Clients » existe dans sept rapports en quatre variantes. Un flux, sept lectures.

## VALIDATION · VALIDATION

**EN.** A fix made once appears in every report.

**FR.** Une correction faite une fois apparaît dans tous les rapports.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating a dataflow for a single report.
- Chaining five dependent dataflows.

**FR**

- Créer un flux pour un seul rapport.
- Enchaîner cinq flux dépendants.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If two reports clean the same table, one of them is wrong.
>
> **FR.** Si deux rapports nettoient la même table, l'un des deux a tort.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-080](../../04-Excel/prompts/GR-XLS-080.md) · Remove fragile external links · Supprimer les liens externes fragiles
- [GR-GOV-001](../../21-AI-Governance/prompts/GR-GOV-001.md) · Check a document before sharing it with AI · Vérifier un document avant de le partager avec une IA
- [GR-AGT-023](../../16-AI-Agents/prompts/GR-AGT-023.md) · Split a task between several agents · Répartir une tâche entre plusieurs agents

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
