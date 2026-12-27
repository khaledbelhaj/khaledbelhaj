# GR-ADV-002 · Extract structured data from invoices

### Extraire des données structurées de factures

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-002)

| Field | Value |
|---|---|
| **ID** | GR-ADV-002 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Get reliable fields from varied documents with arithmetic checks.

**FR.** Obtenir des champs fiables depuis des documents variés, avec contrôle arithmétique.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT_LIST}}` | Documents | Documents | Guide 2025.pdf, March note.docx · Guide 2025.pdf, Note mars.docx |
| `{{OUTPUT_SCHEMA}}` | Output schema | Schéma de sortie | number, date, net, tax, total · numéro, date, total HT, taxe, total |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get reliable fields from varied documents with arithmetic checks.

# Data supplied
- Documents: {{DOCUMENT_LIST}}
- Output schema: {{OUTPUT_SCHEMA}}
- Tolerance: {{TOLERANCE}}

# Method
1. Define each field, its format and what to do if missing.
2. Extract without fixing or completing.
3. Check: net + tax = total, within {{TOLERANCE}}.
4. Send every failure to human review.

# Rules
- No automatic posting or payment from the extraction.
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Field table, status, review reason, review rate.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es ingénieur IA appliquée qui mesure avant de déployer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir des champs fiables depuis des documents variés, avec contrôle arithmétique.

# Données fournies
- Documents : {{DOCUMENT_LIST}}
- Schéma de sortie : {{OUTPUT_SCHEMA}}
- Tolérance : {{TOLERANCE}}

# Méthode
1. Définis chaque champ, son format et quoi faire s'il manque.
2. Extrais sans corriger ni compléter.
3. Vérifie : total hors taxe + taxe = total, à {{TOLERANCE}} près.
4. Envoie en revue humaine tout échec.

# Règles
- Aucune comptabilisation ni paiement automatique à partir de l'extraction.
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des champs, statut, motif de revue, taux de revue.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Field table, status, review reason, review rate.

**FR.** Table des champs, statut, motif de revue, taux de revue.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 1,000.00 + 190.00 = 1,190.00 correct. 1,000.00 + 190.00 ≠ 1,910.00: review.

**FR.** 1 000,00 + 190,00 = 1 190,00 correct. 1 000,00 + 190,00 ≠ 1 910,00 : revue.

## VALIDATION · VALIDATION

**EN.** Compare with 30 manually entered invoices.

**FR.** Comparez 30 factures saisies à la main.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking AI to "fix" totals.
- Measuring success on easy invoices.

**FR**

- Demander à l'IA de « corriger » les totaux.
- Mesurer la réussite sur des factures faciles.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The arithmetic check catches many reading errors. It costs nothing.
>
> **FR.** Le contrôle arithmétique attrape une bonne part des erreurs de lecture. Il ne coûte rien.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-020](../../04-Excel/prompts/GR-XLS-020.md) · Set effective data validation · Poser des validations de saisie efficaces
- [GR-FIN-007](../../09-Finance-Accounting/prompts/GR-FIN-007.md) · Check sales tax consistency · Contrôler la cohérence de la taxe sur les ventes
- [GR-PAU-009](../../18-Power-Automate/prompts/GR-PAU-009.md) · Add AI to a flow with control · Ajouter l'IA dans un flux avec contrôle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
