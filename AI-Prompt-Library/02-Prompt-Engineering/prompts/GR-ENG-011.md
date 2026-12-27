# GR-ENG-011 · Add good examples to a prompt

### Ajouter de bons exemples à un prompt

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-011)

| Field | Value |
|---|---|
| **ID** | GR-ENG-011 |
| **CATEGORY** | Prompt Engineering · Prompts that improve other prompts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Choose examples that show the rule, edge cases included.

**FR.** Choisir des exemples qui montrent la règle, y compris les cas limites.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose examples that show the rule, edge cases included.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. Find what the instructions fail to describe.
2. Write three examples: common, edge, refusal.
3. Check that no accidental detail will be copied.
4. Put them in a format distinct from real data.

# Rules
- Fictitious examples only.
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three input-output examples, completed prompt, copying risks.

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
Choisir des exemples qui montrent la règle, y compris les cas limites.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Repère ce que les consignes n'arrivent pas à décrire.
2. Écris trois exemples : courant, limite, refus.
3. Vérifie qu'aucun détail accidentel ne sera imité.
4. Place-les dans un format distinct des vraies données.

# Règles
- Exemples fictifs uniquement.
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois exemples entrée et sortie, prompt complété, risques d'imitation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three input-output examples, completed prompt, copying risks.

**FR.** Trois exemples entrée et sortie, prompt complété, risques d'imitation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Refusal: "Hello, thank you" gives category "not applicable", not "complaint".

**FR.** Refus : « Bonjour, merci » donne la catégorie « sans objet », pas « réclamation ».

## VALIDATION · VALIDATION

**EN.** Test with a case very different from the three examples.

**FR.** Testez avec un cas très différent des trois exemples.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Giving three nearly identical examples.
- Using a real customer as an example.

**FR**

- Donner trois exemples presque identiques.
- Mettre un client réel en exemple.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The refusal example is the most useful and the most often forgotten.
>
> **FR.** L'exemple du refus est le plus utile et le plus souvent oublié.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-016](GR-ENG-016.md) · Choose the right output format · Choisir le bon format de sortie
- [GR-PQ-006](../../05-Power-Query/prompts/GR-PQ-006.md) · Write a documented custom M function · Écrire une fonction M personnalisée et documentée
- [GR-GOV-003](../../21-AI-Governance/prompts/GR-GOV-003.md) · Write an AI usage policy · Rédiger une charte d'usage de l'IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
