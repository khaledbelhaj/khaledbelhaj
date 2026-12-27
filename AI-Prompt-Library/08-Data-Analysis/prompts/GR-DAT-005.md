# GR-DAT-005 · Check a correlation before mentioning it

### Vérifier une corrélation avant d'en parler

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-005)

| Field | Value |
|---|---|
| **ID** | GR-DAT-005 |
| **CATEGORY** | Data Analysis · Explore and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Avoid presenting a coincidence as a cause.

**FR.** Éviter de présenter une coïncidence comme une cause.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CLAIM}}` | Claim to check | Affirmation à vérifier | 80% of data projects fail · 80 % des projets de données échouent |
| `{{DATA_DESCRIPTION}}` | Data description | Description des données | 3,000 orders, 8 columns, 2024-2025 · 3 000 commandes, 8 colonnes, 2024-2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Avoid presenting a coincidence as a cause.

# Data supplied
- Claim to check: {{CLAIM}}
- Data description: {{DATA_DESCRIPTION}}

# Method
1. Look at the scatter shape, not only the coefficient.
2. Look for a third variable and a shared trend.
3. Test the relation by subgroup and period.
4. Suggest the experiment or data that would settle it.

# Rules
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Verdict, rival explanations, honest wording, deciding test.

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
Éviter de présenter une coïncidence comme une cause.

# Données fournies
- Affirmation à vérifier : {{CLAIM}}
- Description des données : {{DATA_DESCRIPTION}}

# Méthode
1. Regarde la forme du nuage de points, pas seulement le coefficient.
2. Cherche une troisième variable et un effet de tendance commune.
3. Teste la relation par sous-groupe et par période.
4. Propose l'expérience ou la donnée qui trancherait.

# Règles
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Verdict, explications rivales, formulation honnête, test décisif.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Verdict, rival explanations, honest wording, deciding test.

**FR.** Verdict, explications rivales, formulation honnête, test décisif.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Trained customers buy more": they may already have been bigger before training.

**FR.** « Les clients formés achètent plus » : ils étaient peut-être déjà plus gros avant la formation.

## VALIDATION · VALIDATION

**EN.** Does the relation hold in each subgroup?

**FR.** La relation tient-elle dans chaque sous-groupe ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "thanks to" instead of "at the same time as".
- Testing forty pairs and keeping the best.

**FR**

- Écrire « grâce à » au lieu de « en même temps que ».
- Tester quarante paires et garder la plus belle.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Replace "causes" with "goes with" and reread. Often the sentence becomes true.
>
> **FR.** Remplacez « cause » par « accompagne » et relisez. Souvent, la phrase devient juste.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-076](../../04-Excel/prompts/GR-XLS-076.md) · Test an Excel model before deciding · Tester un modèle Excel avant de décider
- [GR-DAT-006](GR-DAT-006.md) · Design an honest before-and-after test · Concevoir un test avant et après honnête
- [GR-GEN-019](../../01-General-AI/prompts/GR-GEN-019.md) · Check a claim before repeating it · Vérifier une affirmation avant de la reprendre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
