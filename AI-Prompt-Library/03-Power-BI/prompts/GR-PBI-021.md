# GR-PBI-021 · Design and test row-level security

### Concevoir et tester la sécurité au niveau des lignes

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-021)

| Field | Value |
|---|---|
| **ID** | GR-PBI-021 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 11 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Guarantee that people see their data and nothing else, with proof.

**FR.** Garantir que chacun voit ses données et rien d'autre, avec une preuve.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{ACCESS_RULES}}` | Access rules | Règles d'accès | Each region sees only its own sales · Chaque région ne voit que ses ventes |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Guarantee that people see their data and nothing else, with proof.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Access rules: {{ACCESS_RULES}}
- User profiles: {{USER_PROFILES}}

# Method
1. Turn {{ACCESS_RULES}} into roles, dynamic where possible.
2. Write the DAX filters and the permissions table.
3. Build the test matrix from {{USER_PROFILES}}, including a user without rights.
4. List possible bypasses: export, workspace role, visible total.

# Rules
- Recall that RLS only applies to users with the Viewer role in the workspace.
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Roles, table, matrix of user, expected, actual; remaining risks.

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
Garantir que chacun voit ses données et rien d'autre, avec une preuve.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Règles d'accès : {{ACCESS_RULES}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Traduis {{ACCESS_RULES}} en rôles, dynamiques quand c'est possible.
2. Écris les filtres DAX et la table d'autorisations.
3. Construis la matrice de test à partir de {{USER_PROFILES}}, avec un utilisateur sans droit.
4. Liste les contournements possibles : export, rôle dans l'espace de travail, total visible.

# Règles
- Rappelle que la RLS ne s'applique qu'aux utilisateurs en rôle Lecteur dans l'espace de travail.
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Rôles, table, matrice utilisateur, attendu, obtenu ; risques restants.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Roles, table, matrix of user, expected, actual; remaining risks.

**FR.** Rôles, table, matrice utilisateur, attendu, obtenu ; risques restants.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Filter: `Permissions[email] = USERPRINCIPALNAME()`. A user without a row sees nothing, not everything.

**FR.** Filtre : `Permissions[email] = USERPRINCIPALNAME()`. Utilisateur sans ligne : aucune donnée, et non toutes.

## VALIDATION · VALIDATION

**EN.** Test with a real Viewer account, not only "View as".

**FR.** Testez avec un vrai compte Lecteur, pas seulement « Afficher comme ».

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Giving readers the Member role.
- Forgetting old assignments after someone leaves.

**FR**

- Donner le rôle Membre à des lecteurs.
- Oublier les anciennes affectations après un départ.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Test the user who should see nothing first. That one reveals leaks.
>
> **FR.** Testez d'abord l'utilisateur qui ne doit rien voir. C'est lui qui révèle les fuites.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-024](../../06-DAX/prompts/GR-DAX-024.md) · Use an inactive relationship at the right time · Utiliser une relation inactive au bon moment
- [GR-XLS-074](../../04-Excel/prompts/GR-XLS-074.md) · Protect a shared workbook · Protéger un classeur partagé
- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
