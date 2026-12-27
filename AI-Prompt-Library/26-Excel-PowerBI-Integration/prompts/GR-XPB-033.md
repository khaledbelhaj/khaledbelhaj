# GR-XPB-033 · Test the refresh of an online Excel file

### Tester l'actualisation d'un fichier Excel en ligne

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-033)

| Field | Value |
|---|---|
| **ID** | GR-XPB-033 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Make sure the report updates when the SharePoint file changes.

**FR.** Garantir que le rapport se met à jour quand le fichier SharePoint change.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FOLDER_SOURCE}}` | Source folder | Dossier source | SharePoint, folder Sales/Inbox · SharePoint, dossier Ventes/Entrant |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make sure the report updates when the SharePoint file changes.

# Data supplied
- Source folder: {{FOLDER_SOURCE}}
- Error message: {{ERROR_MESSAGE}}

# Method
1. Check the connector used: local file, Web or SharePoint folder.
2. Give the M query suited to the service.
3. Set credentials and privacy level.
4. List five failure causes with symptoms.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
M code, settings, table of symptom, cause, action.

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
Garantir que le rapport se met à jour quand le fichier SharePoint change.

# Données fournies
- Dossier source : {{FOLDER_SOURCE}}
- Message d'erreur : {{ERROR_MESSAGE}}

# Méthode
1. Vérifie le connecteur utilisé : fichier local, Web ou dossier SharePoint.
2. Donne la requête M adaptée au service.
3. Règle identifiants et niveau de confidentialité.
4. Liste cinq causes d'échec avec leur symptôme.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code M, réglages, tableau symptôme, cause, action.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** M code, settings, table of symptom, cause, action.

**FR.** Code M, réglages, tableau symptôme, cause, action.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `SharePoint.Files("https://contoso.sharepoint.com/sites/Finance", [ApiVersion = 15])`, then filter on the file name.

**FR.** `SharePoint.Files("https://contoso.sharepoint.com/sites/Finance", [ApiVersion = 15])`, puis filtrer sur le nom du fichier.

## VALIDATION · VALIDATION

**EN.** Change a cell, refresh in the service, check the page.

**FR.** Modifiez une cellule, actualisez dans le service, vérifiez la page.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Connecting to a C:\ path synchronised by OneDrive.
- Leaving the file checked out by a user.

**FR**

- Connecter un chemin C:\ synchronisé par OneDrive.
- Laisser le fichier extrait par un utilisateur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A "C:\Users" path in a published query is a scheduled failure.
>
> **FR.** Un chemin « C:\Users » dans une requête publiée est une panne programmée.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-020](../../03-Power-BI/prompts/GR-PBI-020.md) · Diagnose a refresh failure · Diagnostiquer un échec d'actualisation
- [GR-PQ-016](../../05-Power-Query/prompts/GR-PQ-016.md) · Set up incremental refresh · Mettre en place une actualisation incrémentielle
- [GR-XLS-068](../../04-Excel/prompts/GR-XLS-068.md) · Diagnose a failing Excel query · Diagnostiquer une requête Excel qui échoue

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
