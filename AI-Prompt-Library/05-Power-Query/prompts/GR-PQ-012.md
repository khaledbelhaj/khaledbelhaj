# GR-PQ-012 · Match two lists with fuzzy matching

### Rapprocher deux listes par correspondance approximative

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-012)

| Field | Value |
|---|---|
| **ID** | GR-PQ-012 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Match names written differently, with a visible confidence level.

**FR.** Associer des noms écrits différemment, avec un niveau de confiance visible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LIST_A}}` | List A | Liste A | Customers from the sales system · Clients du logiciel de vente |
| `{{LIST_B}}` | List B | Liste B | Customers from accounting · Clients de la comptabilité |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Match names written differently, with a visible confidence level.

# Data supplied
- List A: {{LIST_A}}
- List B: {{LIST_B}}
- Threshold: {{THRESHOLD}}

# Method
1. Normalise {{LIST_A}} and {{LIST_B}} before any comparison.
2. Run exact matches first, then fuzzy ones at {{THRESHOLD}}.
3. Show the score and cases with several candidates.
4. Prepare the list for a person to approve.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
M code, three lists: certain, to approve, no match.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste Power Query qui écrit un code M clair et robuste.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Associer des noms écrits différemment, avec un niveau de confiance visible.

# Données fournies
- Liste A : {{LIST_A}}
- Liste B : {{LIST_B}}
- Seuil : {{THRESHOLD}}

# Méthode
1. Normalise {{LIST_A}} et {{LIST_B}} avant toute comparaison.
2. Fais d'abord les correspondances exactes, puis approximatives au seuil {{THRESHOLD}}.
3. Affiche le score et les cas à plusieurs candidats.
4. Prépare la liste à valider par une personne.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code M, trois listes : certain, à valider, sans correspondance.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** M code, three lists: certain, to approve, no match.

**FR.** Code M, trois listes : certain, à valider, sans correspondance.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Company 041" and "Cie 041": same e-mail, so a likely duplicate, to be confirmed.

**FR.** « Company 041 » et « Cie 041 » : même e-mail, donc doublon probable, à confirmer.

## VALIDATION · VALIDATION

**EN.** Read the 20 matches with the lowest score.

**FR.** Relisez les 20 correspondances de score le plus bas.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Lowering the threshold until everything matches.
- Merging third parties automatically.

**FR**

- Baisser le seuil jusqu'à ce que tout corresponde.
- Fusionner automatiquement des tiers.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Compare a stable identifier too: e-mail, tax number. The name alone proves nothing.
>
> **FR.** Comparez aussi un identifiant stable : e-mail, numéro fiscal. Le nom seul ne prouve rien.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-022](../../04-Excel/prompts/GR-XLS-022.md) · Match nearly identical names · Rapprocher des noms presque identiques
- [GR-XLS-006](../../04-Excel/prompts/GR-XLS-006.md) · Compare two lists and find differences · Comparer deux listes et trouver les différences
- [GR-FIN-005](../../09-Finance-Accounting/prompts/GR-FIN-005.md) · Check matching on customer and supplier accounts · Vérifier le lettrage des comptes de tiers

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
