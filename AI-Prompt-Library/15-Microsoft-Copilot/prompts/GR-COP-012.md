# GR-COP-012 · Design a guided Copilot Studio topic

### Concevoir une rubrique guidée Copilot Studio

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-012)

| Field | Value |
|---|---|
| **ID** | GR-COP-012 |
| **CATEGORY** | Microsoft Copilot · Work with your company data |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | Copilot Studio |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Describe a reliable dialogue for a frequent, error-sensitive request.

**FR.** Décrire un dialogue fiable pour une demande fréquente et sensible à l'erreur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{INPUT_FIELDS}}` | Input fields | Champs de saisie | Date, amount, reason · Date, montant, motif |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Describe a reliable dialogue for a frequent, error-sensitive request.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Input fields: {{INPUT_FIELDS}}
- User profiles: {{USER_PROFILES}}

# Method
1. Choose what must be guided and what can stay free.
2. Write questions, one piece of information at a time.
3. Plan for invalid answer, abandonment and return.
4. End with a summary to confirm.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Dialogue diagram, texts, checks, error cases.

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
Décrire un dialogue fiable pour une demande fréquente et sensible à l'erreur.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Champs de saisie : {{INPUT_FIELDS}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Choisis ce qui doit être guidé et ce qui peut rester libre.
2. Écris les questions, une information à la fois.
3. Prévois réponse invalide, abandon et retour.
4. Termine par un récapitulatif à confirmer.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma du dialogue, textes, contrôles, cas d'erreur.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Dialogue diagram, texts, checks, error cases.

**FR.** Schéma du dialogue, textes, contrôles, cas d'erreur.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "32 March": "That date does not exist. Which day would you like?"

**FR.** « 32 mars » : « Cette date n'existe pas. Quel jour souhaitez-vous ? »

## VALIDATION · VALIDATION

**EN.** A user makes two mistakes and still finishes.

**FR.** Un utilisateur se trompe deux fois et termine quand même.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking eight questions in a row.
- Saving before the summary.

**FR**

- Poser huit questions d'affilée.
- Enregistrer avant le récapitulatif.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Have two colleagues act the dialogue aloud before building it.
>
> **FR.** Faites jouer le dialogue à voix haute par deux collègues avant de le construire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-011](GR-COP-011.md) · Write instructions for a Copilot Studio agent · Écrire les instructions d'un agent Copilot Studio
- [GR-COP-007](GR-COP-007.md) · Measure how reliable Copilot is on a Power BI report · Mesurer la fiabilité de Copilot sur un rapport Power BI
- [GR-AGT-021](../../16-AI-Agents/prompts/GR-AGT-021.md) · Define the handover to a human · Définir le relais vers un humain

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
