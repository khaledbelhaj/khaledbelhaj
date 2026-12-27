# GR-COP-013 · Choose the first Copilot use cases

### Choisir les premiers cas d'usage Copilot

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-013)

| Field | Value |
|---|---|
| **ID** | GR-COP-013 |
| **CATEGORY** | Microsoft Copilot · Deploy and adopt |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Digital transformation, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Select a few measurable uses before buying licences.

**FR.** Sélectionner quelques usages mesurables avant d'acheter des licences.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DEPARTMENT_NEEDS}}` | Department needs | Besoins des services | Sales: customer detail. Finance: monthly total · Ventes : détail client. Finance : total mensuel |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{LICENSING_CONTEXT}}` | Available licences | Licences disponibles | 12 Pro licences, no capacity · 12 licences Pro, aucune capacité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Select a few measurable uses before buying licences.

# Data supplied
- Department needs: {{DEPARTMENT_NEEDS}}
- User profiles: {{USER_PROFILES}}
- Available licences: {{LICENSING_CONTEXT}}

# Method
1. List frequent tasks done in Microsoft 365.
2. Assess frequency, time, risk and data needed.
3. Check the licence each one requires.
4. Suggest a six-week trial with measurement.

# Rules
- Rights by licence change: refer to the official page and its date.
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Case table, licence to check, trial, measures.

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
Sélectionner quelques usages mesurables avant d'acheter des licences.

# Données fournies
- Besoins des services : {{DEPARTMENT_NEEDS}}
- Profils d'utilisateurs : {{USER_PROFILES}}
- Licences disponibles : {{LICENSING_CONTEXT}}

# Méthode
1. Liste les tâches fréquentes faites dans Microsoft 365.
2. Évalue fréquence, durée, risque et données nécessaires.
3. Vérifie la licence requise pour chacune.
4. Propose un essai de six semaines avec mesure.

# Règles
- Les droits par licence changent : renvoie à la page officielle et à sa date.
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des cas, licence à vérifier, essai, mesures.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Case table, licence to check, trial, measures.

**FR.** Table des cas, licence à vérifier, essai, mesures.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Meeting summary: 12 times a week, low risk. Legal opinion: high risk, excluded.

**FR.** Résumé de réunion : 12 fois par semaine, risque faible. Avis juridique : risque élevé, exclu.

## VALIDATION · VALIDATION

**EN.** Time is measured before the trial.

**FR.** Le temps est mesuré avant l'essai.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Equipping executives first on principle.
- Measuring satisfaction only.

**FR**

- Équiper d'abord les dirigeants par principe.
- Mesurer la satisfaction seulement.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Choose volunteers with a real irritant. Enthusiasm alone fades.
>
> **FR.** Choisissez des volontaires qui ont un vrai irritant. L'enthousiasme seul retombe.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-042](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-042.md) · Split work between Copilot in Excel and in Power BI · Répartir le travail entre Copilot Excel et Copilot Power BI
- [GR-BIN-005](../../23-Business-Intelligence/prompts/GR-BIN-005.md) · Build a data quality plan · Construire un plan de qualité des données
- [GR-GOV-004](../../21-AI-Governance/prompts/GR-GOV-004.md) · Assess the risks of an AI use case · Évaluer les risques d'un cas d'usage d'IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
