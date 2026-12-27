# GR-BIN-004 · Audit usage of existing reports

### Auditer l'usage des rapports existants

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-004)

| Field | Value |
|---|---|
| **ID** | GR-BIN-004 |
| **CATEGORY** | Business Intelligence · Strategy and organisation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Find useful, dead or redundant reports.

**FR.** Trouver les rapports utiles, morts ou redondants.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{USAGE_LIST}}` | Recorded uses | Usages recensés | report;users;frequency · rapport;utilisateurs;fréquence |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find useful, dead or redundant reports.

# Data supplied
- Report inventory: {{REPORT_INVENTORY}}
- Recorded uses: {{USAGE_LIST}}

# Method
1. Cross inventory with views.
2. Group reports answering the same question.
3. Classify: keep, merge, archive, investigate.
4. Write the message before archiving.

# Rules
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Decision table, families, message, archiving calendar.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es architecte décisionnel qui choisit la solution la plus simple.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Trouver les rapports utiles, morts ou redondants.

# Données fournies
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Usages recensés : {{USAGE_LIST}}

# Méthode
1. Croise inventaire et consultations.
2. Regroupe les rapports répondant à la même question.
3. Classe : garder, fusionner, archiver, enquêter.
4. Écris le message avant archivage.

# Règles
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table de décision, familles, message, calendrier d'archivage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Decision table, families, message, archiving calendar.

**FR.** Table de décision, familles, message, calendrier d'archivage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 64 reports, 23 without a reader for 90 days, 5 versions of the same sales report.

**FR.** 64 rapports, 23 sans lecteur depuis 90 jours, 5 versions du même rapport de ventes.

## VALIDATION · VALIDATION

**EN.** An annual report is not classed dead in March.

**FR.** Un rapport annuel n'est pas classé mort en mars.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Deleting without a waiting period.
- Judging a report by views alone.

**FR**

- Supprimer sans période d'attente.
- Juger un rapport au nombre de vues seulement.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Archive, wait a month, then delete. Silence is an answer.
>
> **FR.** Archivez, attendez un mois, puis supprimez. Le silence est une réponse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-030](../../03-Power-BI/prompts/GR-PBI-030.md) · Measure real report usage · Mesurer l'usage réel des rapports
- [GR-PBI-027](../../03-Power-BI/prompts/GR-PBI-027.md) · Explain a gap between two reports · Expliquer un écart entre deux rapports
- [GR-PBI-016](../../03-Power-BI/prompts/GR-PBI-016.md) · Audit a DAX measure library · Auditer une bibliothèque de mesures DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
