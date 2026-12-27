# GR-GOV-001 · Check a document before sharing it with AI

### Vérifier un document avant de le partager avec une IA

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-001)

| Field | Value |
|---|---|
| **ID** | GR-GOV-001 |
| **CATEGORY** | AI Governance · Rules and confidentiality |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Decide whether a document can be shared, after cleaning, or not at all.

**FR.** Décider si un document peut être partagé, après nettoyage, ou pas du tout.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT_DESCRIPTION}}` | Document description | Description du document | Table of 40 employees with pay and department · Tableau de 40 salariés avec salaire et service |
| `{{SHARING_RULES}}` | Sharing rules | Règles de partage | Customer data forbidden outside approved tools · Données clients interdites hors outils approuvés |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide whether a document can be shared, after cleaning, or not at all.

# Data supplied
- Document description: {{DOCUMENT_DESCRIPTION}}
- Sharing rules: {{SHARING_RULES}}

# Method
1. Ask for a description of the document, not the document itself.
2. Classify data: personal, contractual, strategic, public.
3. Compare with {{SHARING_RULES}}.
4. Suggest: share, clean, replace with an example, refrain.

# Rules
- When in doubt, the answer is "do not share" until approved.
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Decision, reasons, items to remove, person to consult.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable de la gouvernance de l'IA, pragmatique et prudent.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Décider si un document peut être partagé, après nettoyage, ou pas du tout.

# Données fournies
- Description du document : {{DOCUMENT_DESCRIPTION}}
- Règles de partage : {{SHARING_RULES}}

# Méthode
1. Demande une description du document, pas le document lui-même.
2. Classe les données : personnelles, contractuelles, stratégiques, publiques.
3. Compare avec {{SHARING_RULES}}.
4. Propose : partager, nettoyer, remplacer par un exemple, s'abstenir.

# Règles
- En cas de doute, la réponse est « ne pas partager » jusqu'à validation.
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Décision, raisons, éléments à retirer, personne à consulter.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Decision, reasons, items to remove, person to consult.

**FR.** Décision, raisons, éléments à retirer, personne à consulter.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Payroll file: do not share. Alternative: ten fictitious rows with the same columns.

**FR.** Fichier de paie : ne pas partager. Alternative : dix lignes fictives avec les mêmes colonnes.

## VALIDATION · VALIDATION

**EN.** Also look in comments, hidden sheets and file properties.

**FR.** Cherchez aussi dans les commentaires, onglets masqués et propriétés du fichier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Pasting the document to ask whether it is confidential.
- Removing names and leaving employee numbers.

**FR**

- Coller le document pour demander s'il est confidentiel.
- Retirer les noms et laisser les matricules.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "Can I share it?" is asked before pasting, not after.
>
> **FR.** La question « puis-je le partager ? » se pose avant de coller, pas après.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-041](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-041.md) · Prepare a migration with AI without sharing your data · Faire préparer une migration par une IA sans lui donner vos données
- [GR-AGT-012](../../16-AI-Agents/prompts/GR-AGT-012.md) · Document watch agent · Agent de veille documentaire
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
