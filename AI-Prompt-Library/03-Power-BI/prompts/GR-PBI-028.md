# GR-PBI-028 · Plan the move to PBIP and Git

### Planifier la migration vers PBIP et Git

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-028)

| Field | Value |
|---|---|
| **ID** | GR-PBI-028 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Move from a shared PBIX file to a versioned, reviewable project.

**FR.** Passer d'un fichier PBIX partagé à un projet versionné et relisible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move from a shared PBIX file to a versioned, reviewable project.

# Data supplied
- Report inventory: {{REPORT_INVENTORY}}
- Team skills: {{TEAM_SKILLS}}

# Method
1. Pick a low-risk pilot from {{REPORT_INVENTORY}}.
2. Describe the PBIP structure, files to ignore and the branch rule.
3. Adapt the support to {{TEAM_SKILLS}}.
4. Set the criterion that allows the next step.

# Rules
- Check the current status of PBIP, TMDL and PBIR in Microsoft documentation.
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Four-week plan, ignore file, one-page guide.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant Power BI senior, attentif au modèle avant les visuels.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Passer d'un fichier PBIX partagé à un projet versionné et relisible.

# Données fournies
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Compétences de l'équipe : {{TEAM_SKILLS}}

# Méthode
1. Choisis dans {{REPORT_INVENTORY}} un rapport pilote à risque faible.
2. Décris la structure PBIP, les fichiers à ignorer et la règle de branche.
3. Adapte l'accompagnement à {{TEAM_SKILLS}}.
4. Fixe le critère qui autorise la suite.

# Règles
- Vérifie dans la documentation Microsoft l'état actuel de PBIP, TMDL et PBIR.
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan de quatre semaines, fichier d'exclusion, guide d'une page.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Four-week plan, ignore file, one-page guide.

**FR.** Plan de quatre semaines, fichier d'exclusion, guide d'une page.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `.gitignore`: `**/.pbi/localSettings.json` and `**/.pbi/cache.abf`, so that no local data is published.

**FR.** `.gitignore` : `**/.pbi/localSettings.json` et `**/.pbi/cache.abf`, pour ne pas publier de données locales.

## VALIDATION · VALIDATION

**EN.** A second computer opens the project and refreshes it.

**FR.** Un second poste ouvre le projet et l'actualise.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Teaching Git on switch day.
- Versioning the data cache.

**FR**

- Enseigner Git le jour de la bascule.
- Versionner le cache de données.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show a successful rollback first. That convinces people, not branches.
>
> **FR.** Montrez d'abord un retour arrière réussi. C'est ce qui convainc, pas les branches.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-014](GR-PBI-014.md) · Merge several PBIX files into one shared model · Fusionner plusieurs fichiers PBIX en un modèle partagé
- [GR-XPB-050](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-050.md) · Design a roadmap for an Excel-born data team · Concevoir la feuille de route d'une équipe data issue d'Excel
- [GR-XLS-088](../../04-Excel/prompts/GR-XLS-088.md) · Build an Excel upskilling plan · Construire un plan de montée en compétence Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
