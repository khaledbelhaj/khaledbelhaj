# GR-PBI-008 · Set up a bridge table

### Mettre en place une table de pont

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-008)

| Field | Value |
|---|---|
| **ID** | GR-PBI-008 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Handle a many-to-many relationship without invisible double counting.

**FR.** Gérer une relation plusieurs à plusieurs sans double compte invisible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{MANY_TO_MANY_CASE}}` | Many-to-many case | Cas plusieurs à plusieurs | A customer has several salespeople · Un client a plusieurs vendeurs |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Handle a many-to-many relationship without invisible double counting.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Many-to-many case: {{MANY_TO_MANY_CASE}}

# Method
1. Describe {{MANY_TO_MANY_CASE}} with a three-row example.
2. Design the bridge table, with or without weighting.
3. Write the relationships and the matching measure.
4. Explain why details can exceed the total and how to tell the reader.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Bridge structure, relationships, measure, reader's note.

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
Gérer une relation plusieurs à plusieurs sans double compte invisible.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Cas plusieurs à plusieurs : {{MANY_TO_MANY_CASE}}

# Méthode
1. Décris {{MANY_TO_MANY_CASE}} avec un exemple de trois lignes.
2. Conçois la table de pont, avec ou sans pondération.
3. Écris les relations et la mesure adaptée.
4. Explique pourquoi le détail peut dépasser le total et comment le dire au lecteur.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Structure du pont, relations, mesure, note pour le lecteur.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Bridge structure, relationships, measure, reader's note.

**FR.** Structure du pont, relations, mesure, note pour le lecteur.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Joint account of 100 for two customers: each sees 100, the total stays 100. With 50/50 weighting each sees 50.

**FR.** Compte joint de 100 pour deux clients : chaque client voit 100, le total reste 100. Avec pondération 50/50, chacun voit 50.

## VALIDATION · VALIDATION

**EN.** Unweighted total equals the fact table total.

**FR.** Total non pondéré égal au total de la table de faits.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Weighting without business agreement.
- Leaving bidirectional filtering open across the model.

**FR**

- Pondérer sans accord du métier.
- Laisser un double filtrage ouvert sur tout le modèle.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write under the visual: "one case may appear under several owners". One sentence, zero meetings.
>
> **FR.** Écrivez sous le visuel : « un dossier peut apparaître chez plusieurs responsables ». Une phrase, zéro réunion.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-019](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-019.md) · Replace VLOOKUPs with relationships · Remplacer des RECHERCHEV par des relations
- [GR-XPB-034](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-034.md) · Reconcile a model with accounting · Rapprocher un modèle avec la comptabilité
- [GR-AGT-002](../../16-AI-Agents/prompts/GR-AGT-002.md) · DAX expert agent · Agent expert DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
