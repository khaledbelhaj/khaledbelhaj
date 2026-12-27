# GR-PBI-025 · Check a report before go-live

### Vérifier un rapport avant la mise en production

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-025)

| Field | Value |
|---|---|
| **ID** | GR-PBI-025 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Decide "publish" or "fix" from factual checks.

**FR.** Décider « publier » ou « corriger » à partir de contrôles factuels.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_DESCRIPTION}}` | Report description | Description du rapport | Monthly sales tracking, 3 pages · Suivi mensuel des ventes, 3 pages |
| `{{REFERENCE_TOTALS}}` | Reference totals | Totaux de référence | 2025 sales: 3,208,524 · Ventes 2025 : 3 208 524 |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide "publish" or "fix" from factual checks.

# Data supplied
- Report description: {{REPORT_DESCRIPTION}}
- Reference totals: {{REFERENCE_TOTALS}}
- User profiles: {{USER_PROFILES}}

# Method
1. Build the checklist: figures, filters, security, performance, readability, refresh.
2. Give the test and acceptance threshold for each.
3. Prepare the reconciliation with {{REFERENCE_TOTALS}}.
4. Word the decision and its reservations.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Grid of check, test, threshold, result, owner; signed decision.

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
Décider « publier » ou « corriger » à partir de contrôles factuels.

# Données fournies
- Description du rapport : {{REPORT_DESCRIPTION}}
- Totaux de référence : {{REFERENCE_TOTALS}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Construis la liste de contrôle : chiffres, filtres, sécurité, performance, lisibilité, actualisation.
2. Donne pour chacun le test et le seuil d'acceptation.
3. Prépare le rapprochement avec {{REFERENCE_TOTALS}}.
4. Formule la décision et ses réserves.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Grille contrôle, test, seuil, résultat, responsable ; décision signée.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Grid of check, test, threshold, result, owner; signed decision.

**FR.** Grille contrôle, test, seuil, résultat, responsable ; décision signée.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 2025 revenue report 3,208,524, accounting 3,208,524, gap 0: accepted. Opening time 9 s, threshold 5 s: reservation.

**FR.** CA 2025 rapport 3 208 524, comptabilité 3 208 524, écart 0 : accepté. Temps d'ouverture 9 s, seuil 5 s : réserve.

## VALIDATION · VALIDATION

**EN.** The check is done by someone who did not build the report.

**FR.** Le contrôle est fait par une personne qui n'a pas construit le rapport.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Testing with an administrator account.
- Accepting an "almost zero" gap without explaining it.

**FR**

- Tester avec son compte administrateur.
- Accepter un écart « presque nul » sans l'expliquer.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An unexplained 0.3% gap is more worrying than an explained 5% one.
>
> **FR.** Un écart de 0,3 % inexpliqué est plus inquiétant qu'un écart de 5 % expliqué.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ADV-007](../../27-Advanced-Use-Cases/prompts/GR-ADV-007.md) · Evaluate an AI assistant before go-live · Évaluer un assistant IA avant sa mise en service
- [GR-COP-007](../../15-Microsoft-Copilot/prompts/GR-COP-007.md) · Measure how reliable Copilot is on a Power BI report · Mesurer la fiabilité de Copilot sur un rapport Power BI
- [GR-XPB-014](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-014.md) · Prepare acceptance testing for a migration · Préparer la recette fonctionnelle d'une migration

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
