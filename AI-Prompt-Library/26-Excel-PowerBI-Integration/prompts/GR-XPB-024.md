# GR-XPB-024 · Handle manual inputs in a Power BI report

### Gérer des saisies manuelles dans un rapport Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-024)

| Field | Value |
|---|---|
| **ID** | GR-XPB-024 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Integrate comments, targets or corrections entered by teams.

**FR.** Intégrer commentaires, objectifs ou corrections saisis par les équipes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INPUT_FIELDS}}` | Input fields | Champs de saisie | Date, amount, reason · Date, montant, motif |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{LICENSING_CONTEXT}}` | Available licences | Licences disponibles | 12 Pro licences, no capacity · 12 licences Pro, aucune capacité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Integrate comments, targets or corrections entered by teams.

# Data supplied
- Input fields: {{INPUT_FIELDS}}
- User profiles: {{USER_PROFILES}}
- Available licences: {{LICENSING_CONTEXT}}

# Method
1. Compare Excel on SharePoint, SharePoint list, Power Apps and available write-back features.
2. Choose from volume, rights and {{LICENSING_CONTEXT}}.
3. Define key, timestamp and author of each input.
4. Plan how to correct a mistake.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Comparison table, input structure, choice, limits.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Intégrer commentaires, objectifs ou corrections saisis par les équipes.

# Données fournies
- Champs de saisie : {{INPUT_FIELDS}}
- Profils d'utilisateurs : {{USER_PROFILES}}
- Licences disponibles : {{LICENSING_CONTEXT}}

# Méthode
1. Compare Excel sur SharePoint, liste SharePoint, Power Apps et fonctions de réécriture disponibles.
2. Choisis selon volume, droits et {{LICENSING_CONTEXT}}.
3. Définis clé, horodatage et auteur de chaque saisie.
4. Prévois la correction d'une erreur.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau comparatif, structure de saisie, choix, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Comparison table, input structure, choice, limits.

**FR.** Tableau comparatif, structure de saisie, choix, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Comment linked to "2025-11, Marketing, Advertising". Without these three keys it shows everywhere.

**FR.** Commentaire lié à « 2025-11, Marketing, Advertising ». Sans ces trois clés, il s'affiche partout.

## VALIDATION · VALIDATION

**EN.** A wrong input can be corrected without losing history.

**FR.** Une saisie erronée se corrige sans perdre l'historique.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Typing directly into the imported table.
- Not recording the author.

**FR**

- Saisir directement dans la table importée.
- Ne pas noter l'auteur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with a SharePoint list. Move to something richer if it is really used.
>
> **FR.** Commencez par une liste SharePoint. Vous passerez à plus riche si elle est vraiment utilisée.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-010](GR-XPB-010.md) · Design an Excel, SharePoint and Power BI architecture · Dessiner l'architecture Excel, SharePoint et Power BI
- [GR-XPB-042](GR-XPB-042.md) · Split work between Copilot in Excel and in Power BI · Répartir le travail entre Copilot Excel et Copilot Power BI
- [GR-COP-008](../../15-Microsoft-Copilot/prompts/GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
