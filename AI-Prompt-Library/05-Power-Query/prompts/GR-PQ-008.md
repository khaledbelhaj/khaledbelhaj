# GR-PQ-008 · Detect anomalies while loading

### Détecter des anomalies dès le chargement

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-008)

| Field | Value |
|---|---|
| **ID** | GR-PQ-008 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Flag suspicious rows before they reach the model.

**FR.** Signaler les lignes suspectes avant qu'elles n'atteignent le modèle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Flag suspicious rows before they reach the model.

# Data supplied
- Sample rows: {{SAMPLE_ROWS}}
- Business rules: {{BUSINESS_RULES}}

# Method
1. Turn {{BUSINESS_RULES}} into simple tests: range, format, cross-column consistency, duplicate.
2. Write a reason column that collects every anomaly of a row.
3. Create a summary by reason.
4. Rank each anomaly: blocking, to fix, to watch.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
M code, summary table, action list.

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
Signaler les lignes suspectes avant qu'elles n'atteignent le modèle.

# Données fournies
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Règles métier : {{BUSINESS_RULES}}

# Méthode
1. Traduis {{BUSINESS_RULES}} en tests simples : plage, format, cohérence entre colonnes, doublon.
2. Écris une colonne de motif qui cumule les anomalies d'une ligne.
3. Crée une synthèse par motif.
4. Classe chaque anomalie : bloquante, à corriger, à surveiller.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code M, tableau de synthèse, liste d'actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** M code, summary table, action list.

**FR.** Code M, tableau de synthèse, liste d'actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Customer_Service: three tickets are closed before they were opened. Reason: "closed_at < opened_at", blocking.

**FR.** Customer_Service : trois tickets sont fermés avant leur ouverture. Motif : « closed_at < opened_at », bloquant.

## VALIDATION · VALIDATION

**EN.** Add one false row by hand: it must come out with the right reason.

**FR.** Ajoutez une ligne fausse à la main : elle doit ressortir avec le bon motif.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Rejecting rows instead of flagging them.
- Setting thresholds without asking the business.

**FR**

- Rejeter les lignes au lieu de les signaler.
- Écrire des seuils sans demander au métier.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Customer_Service.xlsx](../../datasets/Customer_Service.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Give every anomaly an owner. Without a name next to it, it will still be there next month.
>
> **FR.** Donnez à chaque anomalie un propriétaire. Sans nom en face, elle sera encore là le mois prochain.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-019](../../04-Excel/prompts/GR-XLS-019.md) · Detect cross-column inconsistencies · Détecter les incohérences entre colonnes
- [GR-SQL-014](../../07-SQL/prompts/GR-SQL-014.md) · Generate a SQL test dataset · Générer un jeu de données SQL de test
- [GR-DAT-001](../../08-Data-Analysis/prompts/GR-DAT-001.md) · Explore an unknown dataset · Explorer un jeu de données inconnu

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
