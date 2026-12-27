# GR-PBI-013 · Handle orphan keys and the blank row

### Traiter les clés orphelines et la ligne vide

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-013)

| Field | Value |
|---|---|
| **ID** | GR-PBI-013 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Understand where the "(Blank)" row comes from and remove it at the source.

**FR.** Comprendre d'où vient la ligne « (Vide) » et la supprimer à la source.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{ORPHAN_KEYS}}` | Orphan keys | Clés orphelines | C081, C092 · C081, C092 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand where the "(Blank)" row comes from and remove it at the source.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Orphan keys: {{ORPHAN_KEYS}}

# Method
1. Explain why a blank row appears in the dimension.
2. Sort {{ORPHAN_KEYS}}: new code, typing error, different format, deletion.
3. Suggest source fix, "Unknown" row or exclusion.
4. Give the monitoring measure for a control page.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of key, cause, amount, decision; control measure.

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
Comprendre d'où vient la ligne « (Vide) » et la supprimer à la source.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Clés orphelines : {{ORPHAN_KEYS}}

# Méthode
1. Explique pourquoi une ligne vide apparaît dans la dimension.
2. Classe {{ORPHAN_KEYS}} : code nouveau, erreur de saisie, format différent, suppression.
3. Propose correction source, ligne « Inconnu » ou exclusion.
4. Donne la mesure de suivi à afficher en contrôle.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau clé, cause, montant, décision ; mesure de contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of key, cause, amount, decision; control measure.

**FR.** Tableau clé, cause, montant, décision ; mesure de contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "P-011" and "P011": 21 orders without a product. Cause: a hyphen added by the export.

**FR.** « P-011 » et « P011 » : 21 commandes sans produit. Cause : un tiret ajouté par l'export.

## VALIDATION · VALIDATION

**EN.** After the fix, the control measure shows zero.

**FR.** Après correction, la mesure de contrôle affiche zéro.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Filtering out "(Blank)" in the visual: the total becomes wrong.
- Deleting orphan sales.

**FR**

- Filtrer « (Vide) » dans le visuel : le total devient faux.
- Supprimer les ventes orphelines.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Size orphans by amount, not by row count. The priority becomes obvious.
>
> **FR.** Chiffrez les orphelins en montant, pas en lignes. La priorité devient évidente.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-018](../../04-Excel/prompts/GR-XLS-018.md) · Find duplicates and decide which to keep · Repérer les doublons et décider lequel garder
- [GR-SQL-002](../../07-SQL/prompts/GR-SQL-002.md) · Deduplicate a table with a clear rule · Dédoublonner une table avec une règle claire
- [GR-VIZ-017](../../20-Data-Visualization/prompts/GR-VIZ-017.md) · Simplify an overloaded page · Réduire une page surchargée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
