# GR-DAX-027 · Bring a measure library up to standard

### Mettre une bibliothèque de mesures aux normes

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-027)

| Field | Value |
|---|---|
| **ID** | GR-DAX-027 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Standardise names, folders, formats and descriptions for all measures.

**FR.** Uniformiser noms, dossiers, formats et descriptions de toutes les mesures.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{NAMING_RULES}}` | Naming rules | Règles de nommage | Sales_YYYY-MM_SITE.xlsx · Ventes_AAAA-MM_SITE.xlsx |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Standardise names, folders, formats and descriptions for all measures.

# Data supplied
- Measure list: {{MEASURE_LIST}}
- Naming rules: {{NAMING_RULES}}

# Method
1. Apply {{NAMING_RULES}} to {{MEASURE_LIST}} and flag ambiguities.
2. Propose display folder, format and description for each measure.
3. Spot near-duplicates by logic, not by name.
4. Give the least risky renaming order.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of old name, new name, folder, format, description, alert.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Uniformiser noms, dossiers, formats et descriptions de toutes les mesures.

# Données fournies
- Liste des mesures : {{MEASURE_LIST}}
- Règles de nommage : {{NAMING_RULES}}

# Méthode
1. Applique {{NAMING_RULES}} à {{MEASURE_LIST}} et signale les ambiguïtés.
2. Propose dossier d'affichage, format et description pour chaque mesure.
3. Repère les quasi-doublons par logique et non par nom.
4. Donne l'ordre de renommage le moins risqué.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau ancien nom, nouveau nom, dossier, format, description, alerte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of old name, new name, folder, format, description, alert.

**FR.** Tableau ancien nom, nouveau nom, dossier, format, description, alerte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `CA2`, `Total_CA` and `Ventes HT` share the same formula: keep `Net Sales`, remove the other two after checking.

**FR.** `CA2`, `Total_CA` et `Ventes HT` ont la même formule : garder `Net Sales`, retirer les deux autres après contrôle.

## VALIDATION · VALIDATION

**EN.** A colleague should guess what a measure holds from its name alone.

**FR.** Un collègue doit deviner le contenu d'une mesure à son seul nom.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Renaming without warning connected Excel reports.
- Writing descriptions that repeat the name.

**FR**

- Renommer sans prévenir les rapports Excel connectés.
- Écrire des descriptions qui répètent le nom.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A useful description says what the measure leaves out.
>
> **FR.** Une description utile dit ce que la mesure exclut.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-016](../../03-Power-BI/prompts/GR-PBI-016.md) · Audit a DAX measure library · Auditer une bibliothèque de mesures DAX
- [GR-PAU-003](../../18-Power-Automate/prompts/GR-PAU-003.md) · Process files dropped in a folder · Traiter les fichiers déposés dans un dossier
- [GR-PQ-002](../../05-Power-Query/prompts/GR-PQ-002.md) · Consolidate a folder of inconsistent Excel files · Consolider un dossier de fichiers Excel hétérogènes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
