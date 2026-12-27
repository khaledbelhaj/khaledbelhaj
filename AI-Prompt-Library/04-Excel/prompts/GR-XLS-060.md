# GR-XLS-060 · Make a checklist that manages itself

### Faire une liste de contrôle qui se pilote

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-060)

| Field | Value |
|---|---|
| **ID** | GR-XLS-060 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Manager, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Create a checklist with status, evidence and late alerts.

**FR.** Créer une liste de contrôle avec statut, preuve et alerte de retard.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CONTROL_POINTS}}` | Control points | Points de contrôle | Total equal to accounting · Total égal à la comptabilité |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create a checklist with status, evidence and late alerts.

# Data supplied
- Control points: {{CONTROL_POINTS}}
- Closing date: {{CLOSING_DATE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Reword {{CONTROL_POINTS}} as yes or no items.
2. Add owner, evidence, due date.
3. Write status formulas at {{CLOSING_DATE}} and completion rate.
4. Block "done" when evidence is empty.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table, formulas, validations, summary.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Créer une liste de contrôle avec statut, preuve et alerte de retard.

# Données fournies
- Points de contrôle : {{CONTROL_POINTS}}
- Date de clôture : {{CLOSING_DATE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Reformule {{CONTROL_POINTS}} en points vérifiables par oui ou non.
2. Ajoute responsable, preuve, échéance.
3. Écris les formules de statut à {{CLOSING_DATE}} et de taux d'achèvement.
4. Bloque « fait » si la preuve est vide.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau, formules, validations, synthèse.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table, formulas, validations, summary.

**FR.** Tableau, formules, validations, synthèse.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=IF(AND(E2="Yes",F2=""),"Evidence missing",IF(E2="Yes","Done",IF(D2<Closing,"Late","To do")))`

**FR.** `=SI(ET(E2="Oui";F2="");"Preuve manquante";SI(E2="Oui";"Fait";SI(D2<Arrete;"En retard";"À faire")))`

## VALIDATION · VALIDATION

**EN.** Tick "Yes" without evidence: the status must say so.

**FR.** Cochez « Oui » sans preuve : le statut doit l'indiquer.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "check quality".
- Fifty items of which ten matter.

**FR**

- Écrire « vérifier la qualité ».
- Cinquante points dont dix servent.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| IF | SI | Excel 2016 or earlier | Available · Disponible |
| AND | ET | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An item that has been green for a year should be removed or tightened.
>
> **FR.** Un point toujours vert depuis un an est à supprimer ou à durcir.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-008](../../09-Finance-Accounting/prompts/GR-FIN-008.md) · Prepare a closing checklist · Préparer la liste de contrôle de clôture
- [GR-VIZ-005](../../20-Data-Visualization/prompts/GR-VIZ-005.md) · Design an executive summary page · Dessiner une page de synthèse pour dirigeants
- [GR-DAX-026](../../06-DAX/prompts/GR-DAX-026.md) · Write DAX control queries · Écrire des requêtes DAX de contrôle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
