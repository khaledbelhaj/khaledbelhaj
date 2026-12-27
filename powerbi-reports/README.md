# Power BI · dix études de cas métier

**Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting**  
Données fictives. Aucune connexion à un serveur.

## Dix cas complets

Chaque dossier contient un jeu de 288 lignes, des mesures, un modèle, cinq exercices corrigés, un contrôle SQL et une maquette. Dans chaque cas, **un problème est caché par le total**. À vous de le trouver.

| | |
|---|---|
| [![Maquette Achats](Achats/dashboard-design.svg)](Achats/README.md)<br>**[Achats](Achats/README.md)** | [![Maquette Commerce](Commerce/dashboard-design.svg)](Commerce/README.md)<br>**[Commerce](Commerce/README.md)** |
| [![Maquette Finance](Finance/dashboard-design.svg)](Finance/README.md)<br>**[Finance](Finance/README.md)** | [![Maquette Inventaire](Inventaire/dashboard-design.svg)](Inventaire/README.md)<br>**[Inventaire](Inventaire/README.md)** |
| [![Maquette Logistique](Logistique/dashboard-design.svg)](Logistique/README.md)<br>**[Logistique](Logistique/README.md)** | [![Maquette Marketing](Marketing/dashboard-design.svg)](Marketing/README.md)<br>**[Marketing](Marketing/README.md)** |
| [![Maquette Qualité](Qualité/dashboard-design.svg)](Qualité/README.md)<br>**[Qualité](Qualité/README.md)** | [![Maquette RH](RH/dashboard-design.svg)](RH/README.md)<br>**[RH](RH/README.md)** |
| [![Maquette Service-Client](Service-Client/dashboard-design.svg)](Service-Client/README.md)<br>**[Service-Client](Service-Client/README.md)** | [![Maquette Vente](Vente/dashboard-design.svg)](Vente/README.md)<br>**[Vente](Vente/README.md)** |

*Maquettes réalisées hors Power BI à partir des données fictives. Pour de vraies captures, voir [Medivia Analytics](../portfolios/medivia-analytics/README.fr.md).*

## Commencer par un atelier de 25 minutes

| Atelier | Question à résoudre | Indicateur |
|---|---|---|
| [Qualité](Qualité/ATELIER.md) | Quel atelier produit le plus de défauts ? | Taux de non-conformité |
| [Achats](Achats/ATELIER.md) | Faut-il renégocier les délais du fournisseur Atlas ? | Livraisons en retard |
| [Commerce](Commerce/ATELIER.md) | Quelle boutique transforme le mieux son trafic ? | Conversion en magasin |
| [Finance](Finance/ATELIER.md) | Quels centres dépassent leur enveloppe ? | Consommation budgétaire |
| [Inventaire](Inventaire/ATELIER.md) | Où renforcer les comptages tournants ? | Exactitude du stock |
| [Logistique](Logistique/ATELIER.md) | Les expéditions respectent-elles la promesse client ? | OTIF |
| [Marketing](Marketing/ATELIER.md) | Quel canal acquiert des prospects au moindre coût ? | Coût par prospect en TND |
| [RH](RH/ATELIER.md) | Comment comparer les absences de deux sites ? | Absentéisme horaire |
| [Service-Client](Service-Client/ATELIER.md) | Quel canal respecte le délai de première réponse ? | Respect du SLA |
| [Vente](Vente/ATELIER.md) | Quelle gamme dégage la meilleure marge ? | Taux de marge sur CA |

## Trois parcours de formation

- **Débuter · 50 min** — Commerce puis Qualité. Distinguer un nombre d’événements et un taux, puis expliquer pourquoi les classements peuvent s’inverser.
- **Piloter les opérations · 100 min** — Achats, Inventaire, Logistique puis Service-Client. Suivre une commande depuis la réception des produits jusqu’à la réponse au client. Les jeux de données sont indépendants.
- **Préparer une revue de direction · 100 min** — Vente, Marketing, RH puis Finance. Pour chaque cas, présenter une décision, une limite et la donnée à recueillir avant d’agir.

## Mode d’emploi

Ouvrez le fichier ATELIER.md de la rubrique choisie. Dans Power BI Desktop, démarrez un rapport vierge par atelier pour conserver les mêmes noms de table et de mesures. Collez le bloc M dans l’éditeur avancé d’une requête vide. Créez ensuite les mesures DAX une par une. Gardez le corrigé fermé jusqu’à votre première tentative.

### Diagnostic rapide

| Symptôme | Vérification |
|---|---|
| Le taux semble cent fois trop élevé | Utiliser le format pourcentage sans multiplier le résultat de DIVIDE par 100. |
| La courbe de référence change quand on sélectionne un segment | Vérifier que le segment utilisé provient de Pilotage[Segment] et que la mesure enlève le filtre sur cette même colonne. |
| Le total diffère de la moyenne des lignes | Diviser la somme des numérateurs par la somme des dénominateurs. Comparer ensuite les poids de chaque ligne. |
| Une cellule de Finance reste vide en mars | Contrôler le budget avant de remplacer une valeur vide par zéro. |

## Pour les formateurs

Faites voter le groupe sur le segment prioritaire avant d’afficher le ratio. Demandez ensuite à deux participants de défendre des choix différents en s’appuyant sur les mêmes chiffres. Terminez par une recommandation qui précise la donnée manquante.

[Cas Finance approfondi](../WORKSHOP.md) · [Audit d’une note IA](../AI-REVIEW.md) · [Tunisia Market Intelligence](../portfolios/tunisia-market-intelligence/README.md) · [Profil du formateur](../README.md)
