# GR-PBI-023 · Set up proportionate Power BI governance

### Établir une gouvernance Power BI proportionnée

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-023)

| Field | Value |
|---|---|
| **ID** | GR-PBI-023 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Define simple rules for workspaces, roles and certification.

**FR.** Définir des règles simples d'espaces de travail, de rôles et de certification.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORGANIZATION_CONTEXT}}` | Organisation context | Contexte de l'organisation | 160 people, three sites · 160 personnes, trois sites |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{CURRENT_PRACTICES}}` | Current practices | Pratiques actuelles | Everyone keeps their own file version · Chacun garde sa version du fichier |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Define simple rules for workspaces, roles and certification.

# Data supplied
- Organisation context: {{ORGANIZATION_CONTEXT}}
- Report inventory: {{REPORT_INVENTORY}}
- Current practices: {{CURRENT_PRACTICES}}

# Method
1. Sort {{REPORT_INVENTORY}} by criticality: personal, team, enterprise.
2. Compare {{CURRENT_PRACTICES}} with the control level each class needs.
3. Suggest naming, ownership, review and archiving rules.
4. Keep the policy to one page.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page policy, role table, 90-day plan.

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
Définir des règles simples d'espaces de travail, de rôles et de certification.

# Données fournies
- Contexte de l'organisation : {{ORGANIZATION_CONTEXT}}
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Pratiques actuelles : {{CURRENT_PRACTICES}}

# Méthode
1. Classe {{REPORT_INVENTORY}} par criticité : personnel, équipe, entreprise.
2. Compare {{CURRENT_PRACTICES}} au niveau de contrôle utile pour chaque classe.
3. Propose règles de nommage, propriétaire, revue et archivage.
4. Limite le règlement à une page.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Règlement d'une page, tableau des rôles, plan de 90 jours.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page policy, role table, 90-day plan.

**FR.** Règlement d'une page, tableau des rôles, plan de 90 jours.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Personal report: no formality. Board report: named owner, double check, certification.

**FR.** Rapport personnel : aucune formalité. Rapport du comité : propriétaire nommé, double contrôle, certification.

## VALIDATION · VALIDATION

**EN.** A newcomer applies the rules without help.

**FR.** Un nouvel arrivant applique les règles sans aide.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Imposing the same process on every report.
- Creating rules that nobody checks.

**FR**

- Imposer le même processus à tous les rapports.
- Créer des règles que personne ne contrôle.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Governance that blocks creates hidden spreadsheets. Control little, but in the right place.
>
> **FR.** Une gouvernance qui bloque crée des fichiers Excel cachés. Contrôlez peu, mais au bon endroit.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GOV-003](../../21-AI-Governance/prompts/GR-GOV-003.md) · Write an AI usage policy · Rédiger une charte d'usage de l'IA
- [GR-XPB-031](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-031.md) · Create an Excel vs Power BI control page · Créer une page de contrôle Excel contre Power BI
- [GR-PQ-016](../../05-Power-Query/prompts/GR-PQ-016.md) · Set up incremental refresh · Mettre en place une actualisation incrémentielle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
