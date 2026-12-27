# GR-GOV-002 · Anonymise a dataset

### Anonymiser un jeu de données

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-002)

| Field | Value |
|---|---|
| **ID** | GR-GOV-002 |
| **CATEGORY** | AI Governance · Rules and confidentiality |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Remove or transform what identifies people while keeping usefulness.

**FR.** Retirer ou transformer ce qui identifie des personnes, en gardant l'utilité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COLUMN_LIST}}` | Column list | Liste des colonnes | number, department, age, city · matricule, service, âge, ville |
| `{{ANALYSIS_GOAL}}` | Analysis goal | But de l'analyse | Find reasons for dissatisfaction · Trouver les motifs d'insatisfaction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Remove or transform what identifies people while keeping usefulness.

# Data supplied
- Column list: {{COLUMN_LIST}}
- Analysis goal: {{ANALYSIS_GOAL}}

# Method
1. Classify columns: direct identifier, indirect, sensitive, neutral.
2. Look for combinations identifying someone.
3. Suggest per column: delete, group, replace, shift.
4. Assess what remains identifiable.

# Rules
- Distinguish anonymisation from mere pseudonymisation, still reversible.
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of column, risk, treatment; combinations; residual risk.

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
Retirer ou transformer ce qui identifie des personnes, en gardant l'utilité.

# Données fournies
- Liste des colonnes : {{COLUMN_LIST}}
- But de l'analyse : {{ANALYSIS_GOAL}}

# Méthode
1. Classe les colonnes : identifiant direct, indirect, sensible, neutre.
2. Cherche les combinaisons qui identifient quelqu'un.
3. Propose par colonne : supprimer, regrouper, remplacer, décaler.
4. Évalue ce qui reste identifiable.

# Règles
- Distingue anonymisation et simple pseudonymisation, encore réversible.
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table colonne, risque, traitement ; combinaisons ; risque restant.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of column, risk, treatment; combinations; residual risk.

**FR.** Table colonne, risque, traitement ; combinaisons ; risque restant.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Department + age + city: a single 61-year-old in logistics in Sfax. Group ages.

**FR.** Service + âge + ville : une seule personne de 61 ans à la logistique de Sfax. Regrouper les âges.

## VALIDATION · VALIDATION

**EN.** No combination covers fewer than five people.

**FR.** Aucune combinaison ne concerne moins de cinq personnes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Believing a code equals anonymity.
- Keeping the lookup table next to it.

**FR**

- Croire qu'un code remplace l'anonymat.
- Garder la table de correspondance à côté.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask a colleague to recognise someone. If they succeed, start again.
>
> **FR.** Demandez à un collègue de reconnaître quelqu'un. S'il réussit, recommencez.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-007](../../05-Power-Query/prompts/GR-PQ-007.md) · Decide what to do with null values · Décider du sort des valeurs nulles
- [GR-DAT-002](../../08-Data-Analysis/prompts/GR-DAT-002.md) · Handle missing values methodically · Traiter les valeurs manquantes avec méthode
- [GR-DAT-001](../../08-Data-Analysis/prompts/GR-DAT-001.md) · Explore an unknown dataset · Explorer un jeu de données inconnu

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
