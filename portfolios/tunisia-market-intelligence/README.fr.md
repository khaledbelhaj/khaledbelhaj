# Tunisia Market Intelligence

**Power BI, prévision et assistant IA contrôlé sur cinq sociétés tunisiennes cotées.**

> **À propos des chiffres.** Le projet d'origine utilise des chiffres d'affaires trimestriels relevés dans les indicateurs d'activité publiés via le CMF et la BVMT. Les 90 valeurs portent encore la mention *à vérifier* dans le fichier source. **Elles ne sont donc pas publiées ici**, pas plus que les prévisions. Les données de ce dossier sont fictives. Rien ici n'est un conseil en investissement.
>
> *Rectification, décembre 2026 : une version précédente de cette page présentait les chiffres du rapport comme fictifs. C'était inexact.*

[English version](README.md) · [23 mesures DAX](docs/measures.md) · [Atelier sur l'agent](../../ai-and-copilot/ai-agents/agent-analyse-dax.md)

## Quelle entreprise progresse le plus vite dans le panel ?

Le classement par chiffre d'affaires donne le poids de chaque entreprise. Pour comparer des sociétés de tailles différentes, le rapport propose aussi une lecture en base 100.

| Vue | Question métier | Point de vigilance |
|---|---|---|
| 01 · Vue d'ensemble | Comment se répartit le chiffre d'affaires ? | La part dépend des trimestres disponibles |
| 02 · Tendances | Les entreprises suivent-elles le même rythme ? | Comparer à partir d'un trimestre commun |
| 03 · Prévisions 2027 | Comment juger les projections ? | Les lire avec l'erreur des quatre derniers trimestres |
| 04 · Ask AI | Que répond le modèle à ma question ? | Français ou arabe, API locale |

![Schéma de la page d'ensemble](../../assets/diagrams/tunisia-market-overview-layout.svg)

## L'assistant ne peut pas inventer un chiffre sans être arrêté

L'IA n'écrit jamais de DAX. Elle choisit parmi six outils validés. Un contrôle compare ensuite chaque nombre de la réponse aux lignes renvoyées par le modèle.

```mermaid
flowchart LR
  V[Ask AI visual<br/>TypeScript, D3] -->|question| P[FastAPI /ask]
  P --> S{Scope filter}
  S -- off topic --> X[Refusal in French or Arabic]
  S -- on topic --> R{Router}
  R -- known pattern --> T[6 fixed DAX tools]
  R -- open question --> L[Language model<br/>picks a tool]
  L --> T
  T --> M[(Power BI model<br/>local instance)]
  M --> G{Number guard}
  G -- all numbers found --> A[Answer, chart, DAX trace]
  G -- unknown number --> B[Blocked]
  C[MCP server] --> T
```

**Testé le 27 décembre 2026 :** routage 15 sur 15, script de prévision sur données fictives. **Non testé lors de cette revue :** la chaîne complète avec Power BI Desktop, un fournisseur d'IA et le serveur MCP.

## Atelier de lecture · 15 minutes

1. Relever les filtres Entreprise, Secteur et Année avant de comparer les cartes. Expliquer pourquoi le chiffre d’affaires 2025 peut changer entre deux pages.
2. Pour deux sociétés, ramener le chiffre d’affaires du premier trimestre commun à 100. Une série passant de 80 à 100 atteint un indice de 125, soit une hausse de 25 %.
3. Repérer une valeur absente dans la vue Tendances. Quelles conclusions changerait son remplacement par zéro ?
4. Expliquer la MAPE à un décideur. Cette moyenne des erreurs absolues en pourcentage mesure la qualité des prévisions passées. Elle devient indéfinie lorsque la valeur réelle utilisée comme dénominateur vaut zéro.


## Essayer

```bash
pip install pandas statsmodels
python make_sample.py      # 3 sociétés fictives, 66 lignes
python forecast.py         # prévision et erreur par société
python evals/run.py        # évaluation du routage, sans clé ni appel IA
```

## Limites connues

- Le contrôle porte sur les nombres, pas sur le sens de la phrase.
- L'API accepte toutes les origines : à restreindre avant tout déploiement.
- Le taux de croissance annuel moyen trompe quand une année est incomplète.
- Les données Google Trends n'ont jamais été chargées.

[Retour au profil](../../README.fr.md) · [Atelier Budget vs Réalisé](../../WORKSHOP.md)
