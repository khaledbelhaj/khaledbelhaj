# GR-PUB-008 · Publish useful open data

### Publier des données ouvertes utiles

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-008)

| Field | Value |
|---|---|
| **ID** | GR-PUB-008 |
| **CATEGORY** | Public Sector · Steer and account |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Prepare a reusable, documented and safe dataset.

**FR.** Préparer un jeu de données réutilisable, documenté et sans risque.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COLUMN_LIST}}` | Column list | Liste des colonnes | number, department, age, city · matricule, service, âge, ville |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{SHARING_RULES}}` | Sharing rules | Règles de partage | Customer data forbidden outside approved tools · Données clients interdites hors outils approuvés |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prepare a reusable, documented and safe dataset.

# Data supplied
- Column list: {{COLUMN_LIST}}
- Target audience: {{TARGET_AUDIENCE}}
- Sharing rules: {{SHARING_RULES}}

# Method
1. Choose columns useful to the target audience.
2. Check identification risks.
3. Describe each column, unit, date and frequency.
4. Add licence, contact and change history.

# Rules
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Column list, risks, notice, update plan.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es agent public expérimenté, neutre et clair.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Préparer un jeu de données réutilisable, documenté et sans risque.

# Données fournies
- Liste des colonnes : {{COLUMN_LIST}}
- Public visé : {{TARGET_AUDIENCE}}
- Règles de partage : {{SHARING_RULES}}

# Méthode
1. Choisis les colonnes utiles au public visé.
2. Contrôle les risques d'identification.
3. Décris chaque colonne, l'unité, la date et la fréquence.
4. Ajoute licence, contact et historique des changements.

# Règles
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Liste de colonnes, risques, notice, plan de mise à jour.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Column list, risks, notice, update plan.

**FR.** Liste de colonnes, risques, notice, plan de mise à jour.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Watering schedule by park: useful and safe. Social interventions by street: do not publish.

**FR.** Horaires d'arrosage par parc : utile et sans risque. Interventions sociales par rue : à ne pas publier.

## VALIDATION · VALIDATION

**EN.** An outside developer uses the file without calling.

**FR.** Un développeur extérieur utilise le fichier sans appeler.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Publishing a PDF.
- Forgetting to update after the first month.

**FR**

- Publier un PDF.
- Oublier de mettre à jour après le premier mois.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Five maintained files beat fifty abandoned ones.
>
> **FR.** Mieux vaut cinq fichiers tenus à jour que cinquante abandonnés.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-012](../../07-SQL/prompts/GR-SQL-012.md) · Make an update query safe · Sécuriser une requête de modification
- [GR-XPB-013](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-013.md) · Produce a data dictionary from a workbook · Produire un dictionnaire de données depuis un classeur
- [GR-ENG-014](../../02-Prompt-Engineering/prompts/GR-ENG-014.md) · Turn a prompt into a reusable template · Transformer un prompt en modèle réutilisable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
