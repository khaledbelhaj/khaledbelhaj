# Prompts · Finance et contrôle de gestion

Remplacez les crochets. N'y mettez aucune donnée confidentielle hors d'un outil approuvé.

[Tous les prompts](README.md)

## 1. Commenter un écart budgétaire

> Voici budget, réel et écart par centre [tableau]. Rédige un commentaire de 80 mots pour le comité de direction. Sépare l'écart net des dépassements cumulés. Cite chaque chiffre avec son centre. N'avance aucune cause absente du tableau.

**À vérifier :** Recalculer deux écarts et la somme des dépassements.

## 2. Décomposer prix et volume

> À partir de quantités et prix N-1 et N par produit [tableau], calcule l'effet volume (Δquantité × prix N-1) et l'effet prix (Δprix × quantité N). Présente les deux par produit, puis le total. Signale les produits sans historique.

**À vérifier :** Volume + prix = variation totale du chiffre d'affaires.

## 3. Relire une prévision

> Voici l'historique et la prévision [données]. Liste les cinq hypothèses implicites. Pour chacune, indique ce qui la rendrait fausse et la donnée qui permettrait de la tester.

**À vérifier :** Chaque hypothèse renvoie à une ligne des données.

## 4. Analyser une balance âgée

> Voici les créances par client et tranche de retard [tableau]. Classe les clients en trois priorités de relance. Explique la règle de classement avant le résultat. Ne qualifie jamais un client d'insolvable.

**À vérifier :** La règle appliquée à la main donne le même ordre.

## 5. Préparer la clôture

> Construis une liste de contrôle de clôture mensuelle pour [type d'entreprise]. Colonnes : tâche, responsable, jour J+n, preuve attendue, risque si oubli. Vingt lignes maximum.

**À vérifier :** Le chef comptable valide l'ordre et les délais.

## 6. Détecter des écritures atypiques

> Propose dix tests pour repérer des écritures à revoir dans un journal contenant [colonnes]. Donne la logique, un exemple de faux positif et la requête SQL. Ne conclus jamais à une fraude.

**À vérifier :** Tester chaque requête sur un extrait connu.

## 7. Expliquer un ratio à un non-financier

> Explique [ratio] à un directeur industriel en 100 mots, avec un exemple chiffré inventé et signalé comme tel. Termine par une situation où ce ratio trompe.

**À vérifier :** L'exemple se recalcule à la main.

## 8. Construire trois scénarios

> À partir de ces hypothèses [liste], construis un scénario bas, central et haut. Ne change que trois variables. Montre la formule du résultat et la variable la plus sensible.

**À vérifier :** Refaire le scénario central dans Excel.

## 9. Préparer les questions du conseil

> Voici la synthèse que je vais présenter [texte]. Joue un administrateur exigeant. Pose les huit questions les plus gênantes, de la plus probable à la moins probable. N'y réponds pas.

**À vérifier :** Une réponse et une source préparées pour chaque question.

## 10. Contrôler une note avant envoi

> Compare cette note [texte] à ces données [tableau]. Liste chaque affirmation chiffrée avec : confirmée, fausse ou non vérifiable. Cite la ligne utilisée.

**À vérifier :** Relire soi-même tout ce qui est non vérifiable.
