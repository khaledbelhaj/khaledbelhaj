# GR-PUB-001 · Rewrite an administrative letter in plain language

### Réécrire un courrier administratif en langage clair

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-001)

| Field | Value |
|---|---|
| **ID** | GR-PUB-001 |
| **CATEGORY** | Public Sector · Write and serve |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Make a letter understandable without losing its legal value.

**FR.** Rendre un courrier compréhensible sans perdre sa valeur juridique.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT}}` | Document | Document | Annual report, 48 pages · Rapport annuel, 48 pages |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{LEGAL_REFERENCES}}` | Legal references supplied | Références juridiques fournies | Official text supplied as attachment · Texte officiel fourni en pièce jointe |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make a letter understandable without losing its legal value.

# Data supplied
- Document: {{DOCUMENT}}
- Target audience: {{TARGET_AUDIENCE}}
- Legal references supplied: {{LEGAL_REFERENCES}}

# Method
1. Put first what the user must do and by when.
2. Replace jargon and keep the references in {{LEGAL_REFERENCES}}.
3. Add appeal routes and contact.
4. List sentences for legal to approve.

# Rules
- Do not quote any law missing from {{LEGAL_REFERENCES}}.
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rewritten letter, before-after table, legal points.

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
Rendre un courrier compréhensible sans perdre sa valeur juridique.

# Données fournies
- Document : {{DOCUMENT}}
- Public visé : {{TARGET_AUDIENCE}}
- Références juridiques fournies : {{LEGAL_REFERENCES}}

# Méthode
1. Place en tête ce que l'usager doit faire et avant quand.
2. Remplace le jargon et garde les références de {{LEGAL_REFERENCES}}.
3. Ajoute voies de recours et contact.
4. Liste les phrases à faire valider par le service juridique.

# Règles
- Ne cite aucun texte de loi absent de {{LEGAL_REFERENCES}}.
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Courrier réécrit, tableau avant et après, points juridiques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rewritten letter, before-after table, legal points.

**FR.** Courrier réécrit, tableau avant et après, points juridiques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "One document is missing. Send proof of address before 15 March."

**FR.** « Il vous manque un document. Envoyez votre justificatif de domicile avant le 15 mars. »

## VALIDATION · VALIDATION

**EN.** An outsider says in ten seconds what they must do.

**FR.** Une personne extérieure dit en dix secondes ce qu'elle doit faire.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Removing a mandatory mention.
- Starting with three articles of law.

**FR**

- Supprimer une mention obligatoire.
- Commencer par trois articles de loi.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Test with someone who has never filled in this form.
>
> **FR.** Testez avec quelqu'un qui n'a jamais rempli ce dossier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-007](../../01-General-AI/prompts/GR-GEN-007.md) · Turn technical text into plain language · Transformer un texte technique en langage clair
- [GR-GOV-004](../../21-AI-Governance/prompts/GR-GOV-004.md) · Assess the risks of an AI use case · Évaluer les risques d'un cas d'usage d'IA
- [GR-PQ-015](../../05-Power-Query/prompts/GR-PQ-015.md) · Explain an inherited M query · Expliquer une requête M héritée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
