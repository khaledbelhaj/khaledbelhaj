# GR-GEN-009 · Write a usable procedure

### Rédiger une procédure applicable

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-009)

| Field | Value |
|---|---|
| **ID** | GR-GEN-009 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Describe a task so that a new person can perform it.

**FR.** Décrire une tâche de façon qu'une personne nouvelle puisse la réaliser.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Describe a task so that a new person can perform it.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Target audience: {{TARGET_AUDIENCE}}
- Known issues: {{KNOWN_ISSUES}}

# Method
1. Check the order and missing steps in {{PROCESS_STEPS}}.
2. Write one action per step with a visible result.
3. Add conditions, exceptions and contacts.
4. Place {{KNOWN_ISSUES}} where they occur.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Numbered procedure, exception table, checklist.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Décrire une tâche de façon qu'une personne nouvelle puisse la réaliser.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Public visé : {{TARGET_AUDIENCE}}
- Problèmes connus : {{KNOWN_ISSUES}}

# Méthode
1. Vérifie l'ordre et les étapes oubliées de {{PROCESS_STEPS}}.
2. Écris une action par étape, avec résultat visible.
3. Ajoute conditions, exceptions et contacts.
4. Intègre {{KNOWN_ISSUES}} à l'endroit où ils surviennent.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Procédure numérotée, tableau des exceptions, liste de contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Numbered procedure, exception table, checklist.

**FR.** Procédure numérotée, tableau des exceptions, liste de contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "4. Click Approve. The status changes to Approved. If not, see exception B."

**FR.** « 4. Cliquez sur Valider. Le statut passe à Approuvé. Sinon, voir l'exception B. »

## VALIDATION · VALIDATION

**EN.** A beginner follows it without asking.

**FR.** Un débutant l'exécute sans poser de question.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "process the file".
- Mixing policy and instructions.

**FR**

- Écrire « traiter le dossier ».
- Mélanger règle et mode d'emploi.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Watch someone follow it in silence. Each hesitation is a line to rewrite.
>
> **FR.** Observez quelqu'un la suivre en silence. Chaque hésitation est une ligne à réécrire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-073](../../04-Excel/prompts/GR-XLS-073.md) · Document a workbook for a successor · Documenter un classeur pour un successeur
- [GR-FIN-008](../../09-Finance-Accounting/prompts/GR-FIN-008.md) · Prepare a closing checklist · Préparer la liste de contrôle de clôture
- [GR-ENG-012](../../02-Prompt-Engineering/prompts/GR-ENG-012.md) · Split a complex task into a prompt chain · Découper une tâche complexe en chaîne de prompts

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
