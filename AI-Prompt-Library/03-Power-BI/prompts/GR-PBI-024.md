# GR-PBI-024 · Write a report's technical documentation

### Rédiger la documentation technique d'un rapport

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-024)

| Field | Value |
|---|---|
| **ID** | GR-PBI-024 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Let another developer take over the report without its author.

**FR.** Permettre à un autre développeur de reprendre le rapport sans son auteur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_DESCRIPTION}}` | Report description | Description du rapport | Monthly sales tracking, 3 pages · Suivi mensuel des ventes, 3 pages |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{REFRESH_SETTINGS}}` | Refresh settings | Réglages d'actualisation | 8 am and 2 pm, standard gateway · 8 h et 14 h, passerelle standard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Let another developer take over the report without its author.

# Data supplied
- Report description: {{REPORT_DESCRIPTION}}
- Model schema: {{MODEL_SCHEMA}}
- Refresh settings: {{REFRESH_SETTINGS}}

# Method
1. Write: purpose, sources, transformations, model, key measures, security, refresh.
2. Add the main decisions and their reasons.
3. List known incidents and workarounds.
4. End with the ten-step takeover procedure.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Structured document, short sections, missing fields flagged.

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
Permettre à un autre développeur de reprendre le rapport sans son auteur.

# Données fournies
- Description du rapport : {{REPORT_DESCRIPTION}}
- Schéma du modèle : {{MODEL_SCHEMA}}
- Réglages d'actualisation : {{REFRESH_SETTINGS}}

# Méthode
1. Rédige : objectif, sources, transformations, modèle, mesures clés, sécurité, actualisation.
2. Ajoute les décisions importantes et leur raison.
3. Liste incidents connus et contournements.
4. Termine par la procédure de reprise en dix étapes.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Document structuré, sections courtes, champs manquants signalés.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Structured document, short sections, missing fields flagged.

**FR.** Document structuré, sections courtes, champs manquants signalés.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Decision: stock at the last available day, because the warehouse does not post on Sundays.

**FR.** Décision : stock au dernier jour disponible, car l'entrepôt ne saisit pas le dimanche.

## VALIDATION · VALIDATION

**EN.** A colleague runs the refresh with this document alone.

**FR.** Un collègue relance l'actualisation avec ce seul document.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing passwords in the document.
- Describing the obvious and hiding the exceptions.

**FR**

- Écrire les mots de passe dans le document.
- Décrire l'évident et taire les exceptions.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Document the "why". The "how" can already be read in the file.
>
> **FR.** Documentez les « pourquoi ». Le « comment » se lit déjà dans le fichier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-010](../../18-Power-Automate/prompts/GR-PAU-010.md) · Document a flow for maintenance · Documenter un flux pour sa maintenance
- [GR-AGT-015](../../16-AI-Agents/prompts/GR-AGT-015.md) · Technical documentation agent · Agent de documentation technique
- [GR-FIN-019](../../09-Finance-Accounting/prompts/GR-FIN-019.md) · Produce a monthly financial report · Produire un rapport financier mensuel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
