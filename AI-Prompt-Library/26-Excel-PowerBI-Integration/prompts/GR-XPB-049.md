# GR-XPB-049 · Build a shared KPI catalogue

### Bâtir un catalogue d'indicateurs commun

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-049)

| Field | Value |
|---|---|
| **ID** | GR-XPB-049 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Write a single definition per KPI for Excel and Power BI.

**FR.** Écrire une seule définition par indicateur pour Excel et Power BI.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_LIST}}` | Indicator list | Liste d'indicateurs | Net sales, margin, active customers · Ventes nettes, marge, clients actifs |
| `{{DEPARTMENT_NEEDS}}` | Department needs | Besoins des services | Sales: customer detail. Finance: monthly total · Ventes : détail client. Finance : total mensuel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write a single definition per KPI for Excel and Power BI.

# Data supplied
- Indicator list: {{KPI_LIST}}
- Department needs: {{DEPARTMENT_NEEDS}}

# Method
1. List competing definitions of {{KPI_LIST}}.
2. For each write: meaning, formula, scope, owner.
3. Provide equivalent Excel formula and DAX measure.
4. Prepare the decision session.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One sheet per KPI, conflict table, agenda.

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
Écrire une seule définition par indicateur pour Excel et Power BI.

# Données fournies
- Liste d'indicateurs : {{KPI_LIST}}
- Besoins des services : {{DEPARTMENT_NEEDS}}

# Méthode
1. Relève les définitions concurrentes de {{KPI_LIST}}.
2. Rédige pour chacune : sens, formule, périmètre, propriétaire.
3. Fournis formule Excel et mesure DAX équivalentes.
4. Prépare la séance d'arbitrage.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche par indicateur, tableau des conflits, ordre du jour.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One sheet per KPI, conflict table, agenda.

**FR.** Fiche par indicateur, tableau des conflits, ordre du jour.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** On-time rate: delivered by the promised day (column set to 1 or 0). Excel: `=AVERAGE([on_time])`. DAX: `AVERAGE(Shipments[on_time])`.

**FR.** Taux à l'heure : livré au plus tard le jour promis (colonne à 1 ou 0). Excel : `=MOYENNE([a_l_heure])`. DAX : `AVERAGE(Shipments[on_time])`.

## VALIDATION · VALIDATION

**EN.** Two people compute the KPI separately and find the same value.

**FR.** Deux personnes calculent l'indicateur séparément et trouvent la même valeur.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Listing 80 KPIs.
- Approving by e-mail without a session.

**FR**

- Lister 80 indicateurs.
- Valider par e-mail sans séance.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the five KPIs that cause arguments.
>
> **FR.** Commencez par les cinq indicateurs qui provoquent des disputes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-BIN-002](../../23-Business-Intelligence/prompts/GR-BIN-002.md) · Create a shared indicator glossary · Créer un glossaire d'indicateurs partagé
- [GR-XPB-002](GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX
- [GR-DAX-001](../../06-DAX/prompts/GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
