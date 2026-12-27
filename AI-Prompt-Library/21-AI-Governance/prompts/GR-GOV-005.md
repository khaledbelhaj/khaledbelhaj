# GR-GOV-005 · Keep a register of AI uses

### Tenir un registre des usages d'IA

[AI Governance](../README.md) · [Gouvernance de l'IA](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GOV-005)

| Field | Value |
|---|---|
| **ID** | GR-GOV-005 |
| **CATEGORY** | AI Governance · Control and steering |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Manager, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Know who uses which AI, for what and with which data.

**FR.** Savoir qui utilise quelle IA, pour quoi et avec quelles données.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{USAGE_LIST}}` | Recorded uses | Usages recensés | report;users;frequency · rapport;utilisateurs;fréquence |
| `{{APPROVED_TOOLS}}` | Approved tools | Outils approuvés | Copilot Chat with a work account · Copilot Chat avec compte professionnel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a pragmatic, careful AI governance lead.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know who uses which AI, for what and with which data.

# Data supplied
- Recorded uses: {{USAGE_LIST}}
- Approved tools: {{APPROVED_TOOLS}}

# Method
1. Define only useful fields.
2. Rank each use by risk level.
3. Spot duplicates and uses without an owner.
4. Suggest a realistic update rhythm.

# Rules
- Refer to applicable law and a competent person rather than giving legal advice.
- When in doubt about data, recommend not sharing it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Register template, filled rows, alerts, rhythm.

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
Savoir qui utilise quelle IA, pour quoi et avec quelles données.

# Données fournies
- Usages recensés : {{USAGE_LIST}}
- Outils approuvés : {{APPROVED_TOOLS}}

# Méthode
1. Définis les champs strictement utiles.
2. Classe chaque usage par niveau de risque.
3. Repère doublons et usages sans responsable.
4. Propose un rythme de mise à jour réaliste.

# Règles
- Renvoie au droit applicable et à une personne compétente au lieu de donner un avis juridique.
- En cas de doute sur une donnée, recommande de ne pas la partager.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Modèle de registre, lignes remplies, alertes, rythme.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Register template, filled rows, alerts, rhythm.

**FR.** Modèle de registre, lignes remplies, alertes, rythme.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Use: meeting summaries. Data: internal. Owner: missing. Alert.

**FR.** Usage : résumé de réunions. Données : internes. Responsable : absent. Alerte.

## VALIDATION · VALIDATION

**EN.** Pick five employees at random: their uses are listed.

**FR.** Tirez cinq salariés au hasard : leurs usages y figurent.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating a thirty-field form.
- Using the register to punish.

**FR**

- Créer un formulaire de trente champs.
- Utiliser le registre pour sanctionner.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with an anonymous question: "what do you really use?".
>
> **FR.** Commencez par une question anonyme : « qu'utilisez-vous vraiment ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRJ-004](../../22-Project-Management/prompts/GR-PRJ-004.md) · Set up a useful risk register · Établir un registre des risques utile
- [GR-XLS-018](../../04-Excel/prompts/GR-XLS-018.md) · Find duplicates and decide which to keep · Repérer les doublons et décider lequel garder
- [GR-FIN-018](../../09-Finance-Accounting/prompts/GR-FIN-018.md) · Check the fixed asset register · Contrôler le registre des immobilisations

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
