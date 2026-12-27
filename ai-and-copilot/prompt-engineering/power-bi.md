# Prompts · Power BI, DAX et données

Remplacez les crochets. N'y mettez aucune donnée confidentielle hors d'un outil approuvé.

[Tous les prompts](README.md)

## 31. Traduire un besoin en indicateurs

> Besoin exprimé : [phrase]. Pose d'abord cinq questions de clarification. Propose ensuite trois indicateurs avec formule, grain et filtre, puis attends ma réponse.

**À vérifier :** Le demandeur choisit, pas l'IA.

## 32. Expliquer une mesure DAX

> Explique cette mesure [DAX] ligne par ligne. Indique le contexte de filtre à chaque étape, le résultat au total et un cas où elle renvoie vide.

**À vérifier :** Tester les trois cas annoncés dans Desktop.

## 33. Écrire une mesure testable

> Modèle : [tables, colonnes, relations]. Écris une mesure DAX pour [besoin]. Utilise uniquement ces noms. Donne ensuite trois tests avec le résultat attendu sur ce mini-jeu [données].

**À vérifier :** Exécuter les tests avant d'utiliser la mesure.

## 34. Optimiser une requête M

> Voici une requête Power Query [code]. Repère les étapes qui empêchent probablement le repli vers la source. Propose un ordre meilleur. Dis ce que tu ne peux pas savoir sans la source.

**À vérifier :** Contrôler avec « Afficher la requête native ».

## 35. Revoir un modèle

> Voici mes tables et relations [liste]. Critique le modèle : grain, sens des filtres, colonnes inutiles, dates. Classe par gravité. Propose la correction la moins coûteuse en premier.

**À vérifier :** Mesurer la taille avant et après.

## 36. Générer des données fictives

> Crée la structure d'un jeu fictif pour [cas]. Colonnes, types, plages, relations et trois anomalies volontaires. Fournis un script Python avec graine fixe. N'utilise aucune entreprise réelle.

**À vérifier :** Relancer le script : le résultat est identique.

## 37. Critiquer un tableau de bord

> Voici la description de ma page [visuels, public, décision]. Quelle question reste sans réponse ? Quels visuels supprimer ? Propose un ordre de lecture.

**À vérifier :** Montrer la page cinq secondes à un utilisateur.

## 38. Documenter un rapport

> À partir de cette liste de mesures [liste], rédige un dictionnaire : définition métier, formule en français, source, limite. Marque « à confirmer » si le nom est ambigu.

**À vérifier :** Le métier valide chaque définition.

## 39. Préparer un test de sécurité

> Rôles RLS : [règles]. Construis un plan de test : utilisateur, page, résultat attendu, tentative de contournement. Inclus un utilisateur sans affectation.

**À vérifier :** Exécuter avec un vrai compte Lecteur.

## 40. Convertir SQL en DAX

> Voici une requête SQL [code] et le modèle [tables]. Écris l'équivalent DAX. Explique les différences sur les valeurs vides et le total.

**À vérifier :** Comparer les deux résultats sur un mois.
