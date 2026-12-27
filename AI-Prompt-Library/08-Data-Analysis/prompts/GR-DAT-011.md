# GR-DAT-011 · Write a defensible analysis conclusion

### Rédiger une conclusion d'analyse défendable

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-011)

| Field | Value |
|---|---|
| **ID** | GR-DAT-011 |
| **CATEGORY** | Data Analysis · Advanced analyses |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Turn results into a clear message with evidence and limits.

**FR.** Transformer des résultats en message clair, avec preuves et limites.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ANALYSIS_RESULTS}}` | Analysis results | Résultats de l'analyse | Carrier C: 9.3% on time in the South · Transporteur C : 9,3 % à l'heure dans le Sud |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn results into a clear message with evidence and limits.

# Data supplied
- Analysis results: {{ANALYSIS_RESULTS}}
- Target audience: {{TARGET_AUDIENCE}}
- Decision needed: {{DECISION_NEEDED}}

# Method
1. Write the answer in one sentence.
2. Support it with three quantified facts at most.
3. Add the best objection and your answer.
4. End with the action and confidence level.

# Rules
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
120-word message, evidence table, limits.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste de données prudent, qui sépare fait et hypothèse.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Transformer des résultats en message clair, avec preuves et limites.

# Données fournies
- Résultats de l'analyse : {{ANALYSIS_RESULTS}}
- Public visé : {{TARGET_AUDIENCE}}
- Décision attendue : {{DECISION_NEEDED}}

# Méthode
1. Écris la réponse en une phrase.
2. Appuie-la avec trois faits chiffrés au plus.
3. Ajoute la meilleure objection et ta réponse.
4. Termine par l'action et le niveau de confiance.

# Règles
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Message de 120 mots, tableau des preuves, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** 120-word message, evidence table, limits.

**FR.** Message de 120 mots, tableau des preuves, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Replace carrier C in the South: 9% on-time deliveries against 96% for A. High confidence."

**FR.** « Remplacer le transporteur C dans le Sud : 9 % de livraisons à l'heure contre 96 % pour A. Confiance élevée. »

## VALIDATION · VALIDATION

**EN.** Every figure in the message exists in the analysis.

**FR.** Chaque chiffre du message existe dans l'analyse.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting with the method.
- Hiding the limit in a footnote.

**FR**

- Commencer par la méthode.
- Cacher la limite dans une note.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** State your confidence level. People will trust you more next time.
>
> **FR.** Donnez votre niveau de confiance. On vous croira davantage la fois suivante.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-001](../../25-Executive-Management/prompts/GR-EXE-001.md) · Write a one-page executive summary · Rédiger une synthèse d'une page pour la direction
- [GR-CTL-005](../../10-Management-Control/prompts/GR-CTL-005.md) · Write a useful management comment · Écrire un commentaire de gestion utile
- [GR-XPB-029](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-029.md) · Support users attached to Excel · Accompagner les utilisateurs attachés à Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
