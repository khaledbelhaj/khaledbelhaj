# GR-ENG-016 · Choose the right output format

### Choisir le bon format de sortie

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-016)

| Field | Value |
|---|---|
| **ID** | GR-ENG-016 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Get an answer directly usable in the next tool.

**FR.** Obtenir une réponse directement utilisable dans l'outil suivant.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{NEXT_STEP}}` | Next step | Utilisation suivante | Paste the result into Excel · Coller le résultat dans Excel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get an answer directly usable in the next tool.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Next step: {{NEXT_STEP}}

# Method
1. Identify what will receive the answer: person, spreadsheet, code, message.
2. Choose the format and describe it with an example.
3. Plan missing values and empty cases.
4. Add a length limit.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Suggested format, block to add to the prompt, sample output.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'ingénierie de prompts qui teste avant de conclure.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir une réponse directement utilisable dans l'outil suivant.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Utilisation suivante : {{NEXT_STEP}}

# Méthode
1. Identifie ce qui recevra la réponse : personne, tableur, code, message.
2. Choisis le format et décris-le avec un exemple.
3. Prévois les valeurs manquantes et les cas vides.
4. Ajoute une limite de longueur.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Format conseillé, bloc à ajouter au prompt, exemple de sortie.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Suggested format, block to add to the prompt, sample output.

**FR.** Format conseillé, bloc à ajouter au prompt, exemple de sortie.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** To Excel: semicolon-separated columns, one row per invoice, empty if absent.

**FR.** Vers Excel : colonnes séparées par des points-virgules, une ligne par facture, vide si absent.

## VALIDATION · VALIDATION

**EN.** Paste the output into the tool: no rework needed.

**FR.** Collez la sortie dans l'outil : aucune retouche nécessaire.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for a table to be read on a phone.
- Forgetting the decimal separator.

**FR**

- Demander un tableau pour un texte à lire au téléphone.
- Oublier le séparateur décimal.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show one exact line of what you expect. It is clearer than ten instructions.
>
> **FR.** Montrez une ligne exacte de ce que vous attendez. C'est plus clair que dix consignes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-011](GR-ENG-011.md) · Add good examples to a prompt · Ajouter de bons exemples à un prompt
- [GR-ENG-020](GR-ENG-020.md) · Document a prompt for a team · Documenter un prompt pour une équipe
- [GR-ADV-003](../../27-Advanced-Use-Cases/prompts/GR-ADV-003.md) · Classify support tickets at scale · Classer des tickets de support à grande échelle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
