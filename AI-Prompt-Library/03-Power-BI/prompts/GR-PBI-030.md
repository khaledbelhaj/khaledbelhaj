# GR-PBI-030 · Measure real report usage

### Mesurer l'usage réel des rapports

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-030)

| Field | Value |
|---|---|
| **ID** | GR-PBI-030 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Decide which reports to keep, improve or retire from viewing data.

**FR.** Décider quels rapports garder, améliorer ou retirer, à partir des consultations.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{USAGE_LIST}}` | Recorded uses | Usages recensés | report;users;frequency · rapport;utilisateurs;fréquence |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide which reports to keep, improve or retire from viewing data.

# Data supplied
- Recorded uses: {{USAGE_LIST}}
- Report inventory: {{REPORT_INVENTORY}}

# Method
1. Cross {{USAGE_LIST}} with {{REPORT_INVENTORY}} to spot unread and duplicate reports.
2. Separate normal low use (annual report) from abandonment.
3. Suggest keep, merge, improve or archive.
4. Write the message to owners.

# Rules
- Analyse report usage, not the individual behaviour of people.
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of report, readers, decision, reason; template message.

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
Décider quels rapports garder, améliorer ou retirer, à partir des consultations.

# Données fournies
- Usages recensés : {{USAGE_LIST}}
- Inventaire des rapports : {{REPORT_INVENTORY}}

# Méthode
1. Croise {{USAGE_LIST}} et {{REPORT_INVENTORY}} pour repérer rapports sans lecteur et doublons.
2. Distingue faible usage normal (rapport annuel) et abandon.
3. Propose garder, fusionner, améliorer ou archiver.
4. Rédige le message aux propriétaires.

# Règles
- Analyse l'usage des rapports, pas le comportement individuel des personnes.
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau rapport, lecteurs, décision, raison ; message type.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of report, readers, decision, reason; template message.

**FR.** Tableau rapport, lecteurs, décision, raison ; message type.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 42 reports: 9 take most of the views, 15 have had no reader for 90 days.

**FR.** 42 rapports : 9 couvrent l'essentiel des consultations, 15 n'ont aucun lecteur depuis 90 jours.

## VALIDATION · VALIDATION

**EN.** The owner confirms before anything is archived.

**FR.** Le propriétaire confirme avant tout archivage.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Deleting without a grace period.
- Judging value by the number of clicks.

**FR**

- Supprimer sans délai de retour.
- Juger la valeur au nombre de clics.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Archive for 30 days, then delete. If nobody calls, you have your answer.
>
> **FR.** Archivez pendant 30 jours, puis supprimez. Si personne n'appelle, vous avez votre réponse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-BIN-004](../../23-Business-Intelligence/prompts/GR-BIN-004.md) · Audit usage of existing reports · Auditer l'usage des rapports existants
- [GR-PBI-014](GR-PBI-014.md) · Merge several PBIX files into one shared model · Fusionner plusieurs fichiers PBIX en un modèle partagé
- [GR-XLS-018](../../04-Excel/prompts/GR-XLS-018.md) · Find duplicates and decide which to keep · Repérer les doublons et décider lequel garder

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
