# GR-COP-014 · Prepare access rights before Copilot

### Préparer les droits d'accès avant Copilot

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-014)

| Field | Value |
|---|---|
| **ID** | GR-COP-014 |
| **CATEGORY** | Microsoft Copilot · Deploy and adopt |
| **LEVEL** | Expert · Expert |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Spot oversharing that AI would make visible.

**FR.** Repérer les partages trop larges qu'une IA rendrait visibles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT_LIST}}` | Documents | Documents | Guide 2025.pdf, March note.docx · Guide 2025.pdf, Note mars.docx |
| `{{ACCESS_RULES}}` | Access rules | Règles d'accès | Each region sees only its own sales · Chaque région ne voit que ses ventes |
| `{{RISK_PRIORITIES}}` | Priority risks | Risques prioritaires | Confidentiality, wrong figure · Confidentialité, erreur de chiffre |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot oversharing that AI would make visible.

# Data supplied
- Documents: {{DOCUMENT_LIST}}
- Access rules: {{ACCESS_RULES}}
- Priority risks: {{RISK_PRIORITIES}}

# Method
1. Rank spaces by sensitivity.
2. Look for "whole company" access, anonymous links and former members.
3. Prioritise: payroll, contracts, management, customers.
4. Write the correction plan and message to owners.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of space, risk, fix, owner, deadline.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Repérer les partages trop larges qu'une IA rendrait visibles.

# Données fournies
- Documents : {{DOCUMENT_LIST}}
- Règles d'accès : {{ACCESS_RULES}}
- Risques prioritaires : {{RISK_PRIORITIES}}

# Méthode
1. Classe les espaces par sensibilité.
2. Cherche accès « toute l'entreprise », liens anonymes et anciens membres.
3. Priorise : paie, contrats, direction, clients.
4. Écris le plan de correction et le message aux propriétaires.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table espace, risque, correction, propriétaire, échéance.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of space, risk, fix, owner, deadline.

**FR.** Table espace, risque, correction, propriétaire, échéance.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Folder "Payroll 2022" readable by 340 people: fix today.

**FR.** Dossier « Paie 2022 » lisible par 340 personnes : corriger aujourd'hui.

## VALIDATION · VALIDATION

**EN.** An ordinary test account no longer finds these files.

**FR.** Un compte de test ordinaire ne trouve plus ces fichiers.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Turning on Copilot, then looking at rights.
- Removing all access without warning.

**FR**

- Activer Copilot puis regarder les droits.
- Retirer tous les accès sans prévenir.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Copilot respects existing rights. The problem is often the existing rights.
>
> **FR.** Copilot respecte les droits existants. Le problème, ce sont souvent les droits existants.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-020](../../16-AI-Agents/prompts/GR-AGT-020.md) · Prepare an agent's knowledge sources · Préparer les sources de connaissance d'un agent
- [GR-COP-009](GR-COP-009.md) · Find information across the company · Retrouver une information dans l'entreprise
- [GR-FIN-008](../../09-Finance-Accounting/prompts/GR-FIN-008.md) · Prepare a closing checklist · Préparer la liste de contrôle de clôture

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
