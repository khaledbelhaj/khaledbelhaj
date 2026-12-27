# Copilot / IA générative · Revue d’une note financière

**15 min · Binômes · Aucun abonnement requis**  
Un analyste rédige, un contrôleur vérifie. Utilisez uniquement les [six lignes fictives](expenses.csv). Si votre organisation autorise un assistant IA, testez la consigne ci-dessous dans son environnement approuvé. Sinon, auditez directement le brouillon fourni.

## Consigne à tester

> Agis comme contrôleur de gestion. À partir du CSV fourni, rédige une note de 70 mots maximum pour la direction. Calcule les écarts de dépenses par mois et équipe en TND, puis distingue le solde net des dépassements cumulés. Signale tout budget nul. Ne déduis aucune cause sans preuve. Termine par une vérification à demander. Fournis séparément les calculs permettant de reproduire tes chiffres.

## Brouillon à auditer

> En mars, les deux équipes ont tenu leur budget. West affiche un écart de 0 %. La baisse des prix fournisseurs explique les économies. Au trimestre, les dépassements cumulés représentent 1 300 TND.

Relevez quatre erreurs. Pour chacune, citez une ligne source ou indiquez la donnée manquante. Vérifiez vos calculs avec [les mesures DAX](measures.dax).

<details>
<summary>Correction et exemple de note</summary>

1. West dépasse son budget de 500 TND en mars. East économise 1 100 TND.
2. Le taux de West est indéfini car le dénominateur est nul.
3. Le CSV ne fournit ni prix unitaires ni volumes. La cause reste inconnue.
4. Les dépassements positifs atteignent 3 100 TND. Après 1 800 TND d’économies, le solde vaut +1 300 TND.

**Note corrigée**

Au premier trimestre, les dépenses atteignent 51 300 TND pour 50 000 TND prévus. Les dépassements de 3 100 TND sont partiellement compensés par 1 800 TND d’économies. En mars, West a dépensé 500 TND sans budget. Vérifier avec le responsable de West si cette dépense relève d’une autorisation exceptionnelle ou d’une erreur d’imputation.

</details>

**Critère de validation** — les quatre erreurs sont corrigées et chaque chiffre est traçable avant diffusion.
