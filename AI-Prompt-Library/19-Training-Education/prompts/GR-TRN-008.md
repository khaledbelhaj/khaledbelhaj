# GR-TRN-008 · Improve a CV honestly

### Améliorer un CV avec honnêteté

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-008)

| Field | Value |
|---|---|
| **ID** | GR-TRN-008 |
| **CATEGORY** | Training & Education · Run, assess, support |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Make real experience visible for a given job.

**FR.** Rendre visible une expérience réelle pour un poste donné.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CV_TEXT}}` | CV without contact details | CV sans coordonnées | Paste the CV without name, address or phone · Coller le CV sans nom, adresse ni téléphone |
| `{{JOB_DESCRIPTION}}` | Job description | Description du poste | Data analyst, team of 4 · Analyste de données, équipe de 4 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make real experience visible for a given job.

# Data supplied
- CV without contact details: {{CV_TEXT}}
- Job description: {{JOB_DESCRIPTION}}

# Method
1. Compare job requirements with evidence in the CV.
2. Rewrite experiences: action, context, real result.
3. Flag gaps without hiding them.
4. Suggest the order and what to remove.

# Rules
- Do not add any skill, date or figure missing from the CV.
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Requirement-evidence table, improved text, questions, gaps.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es formateur certifié qui fait pratiquer avant d'expliquer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Rendre visible une expérience réelle pour un poste donné.

# Données fournies
- CV sans coordonnées : {{CV_TEXT}}
- Description du poste : {{JOB_DESCRIPTION}}

# Méthode
1. Compare les exigences du poste et les preuves du CV.
2. Réécris les expériences : action, contexte, résultat réel.
3. Signale les manques sans les cacher.
4. Propose l'ordre et ce qu'il faut supprimer.

# Règles
- N'ajoute aucune compétence, date ou chiffre absent du CV.
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table exigence et preuve, texte amélioré, questions, manques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Requirement-evidence table, improved text, questions, gaps.

**FR.** Table exigence et preuve, texte amélioré, questions, manques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "In charge of reports" becomes "Produced 12 monthly reports for 4 directors", if the figure is true.

**FR.** « Chargé des rapports » devient « Produit 12 rapports mensuels pour 4 directeurs », si le chiffre est vrai.

## VALIDATION · VALIDATION

**EN.** You can talk about each line for two minutes.

**FR.** Vous pouvez raconter chaque ligne pendant deux minutes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Copying the job advert's words without evidence.
- Leaving address and birth date in the AI tool.

**FR**

- Copier les mots de l'annonce sans preuve.
- Laisser adresse et date de naissance dans l'outil d'IA.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Remove your contact details before pasting the CV. Put them back at the end.
>
> **FR.** Retirez vos coordonnées avant de coller le CV. Remettez-les à la fin.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-TRN-009](GR-TRN-009.md) · Prepare for a job interview · Préparer un entretien d'embauche
- [GR-ENG-001](../../02-Prompt-Engineering/prompts/GR-ENG-001.md) · Improve an existing prompt · Améliorer un prompt existant
- [GR-HRM-007](../../11-Human-Resources/prompts/GR-HRM-007.md) · Write a clear, open job advert · Rédiger une offre d'emploi claire et ouverte

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
