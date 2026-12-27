# GR-XPB-039 · Migrate an HR dashboard from Excel to Power BI

### Migrer un tableau de bord RH d'Excel vers Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-039)

| Field | Value |
|---|---|
| **ID** | GR-XPB-039 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Move HR indicators while protecting individuals.

**FR.** Transférer des indicateurs sociaux en protégeant les personnes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_DEFINITION}}` | Indicator definition | Définition de l'indicateur | On-time deliveries ÷ total deliveries · Livraisons à l'heure ÷ livraisons totales |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{ACCESS_RULES}}` | Access rules | Règles d'accès | Each region sees only its own sales · Chaque région ne voit que ses ventes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move HR indicators while protecting individuals.

# Data supplied
- Indicator definition: {{KPI_DEFINITION}}
- Table structure: {{TABLE_STRUCTURE}}
- Access rules: {{ACCESS_RULES}}

# Method
1. Check each indicator's definition: headcount, absence, leavers.
2. Replace names with ids and remove useless columns.
3. Apply {{ACCESS_RULES}} and a minimum group size.
4. Compare three months with old results.

# Rules
- Display no result for a group of fewer than five people.
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Dictionary, model, access rules, check.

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
Transférer des indicateurs sociaux en protégeant les personnes.

# Données fournies
- Définition de l'indicateur : {{KPI_DEFINITION}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles d'accès : {{ACCESS_RULES}}

# Méthode
1. Vérifie la définition de chaque indicateur : effectif, absentéisme, départs.
2. Remplace noms par identifiants et retire les colonnes inutiles.
3. Applique {{ACCESS_RULES}} et un seuil d'effectif minimal.
4. Compare trois mois aux anciens résultats.

# Règles
- N'affiche aucun résultat pour un groupe de moins de cinq personnes.
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Dictionnaire, modèle, règles d'accès, contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Dictionary, model, access rules, check.

**FR.** Dictionnaire, modèle, règles d'accès, contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Team of three: absence rate reveals who is ill. Display "group too small".

**FR.** Service de trois personnes : l'absentéisme révèle qui est malade. Affichage « effectif insuffisant ».

## VALIDATION · VALIDATION

**EN.** A Viewer cannot identify anyone.

**FR.** Un utilisateur Lecteur ne peut retrouver aucune personne.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Migrating birth dates and medical reasons.
- Protecting the page but not the export.

**FR**

- Migrer dates de naissance et motifs médicaux.
- Protéger la page mais pas l'export.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The best protection is the column you did not import.
>
> **FR.** La meilleure protection est la colonne que l'on n'a pas importée.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-HRM-006](../../11-Human-Resources/prompts/GR-HRM-006.md) · Build an HR dashboard · Construire un tableau de bord social
- [GR-CTL-013](../../10-Management-Control/prompts/GR-CTL-013.md) · Design a management dashboard · Concevoir un tableau de bord de gestion
- [GR-HRM-012](../../11-Human-Resources/prompts/GR-HRM-012.md) · Check HR data before analysis · Contrôler des données RH avant analyse

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
