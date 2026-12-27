# Langoustine Hotels : rapport du directeur général (version courte)

![Couverture du rapport](couverture.png)

Tableau de bord Power BI (format PBIP) pour la direction d'un groupe hôtelier tunisien.
Question posée : **mes chambres se vendent-elles au bon prix, et suis-je payé ?**

> Groupe, partenaires, dossiers et montants sont **100 % fictifs**. Les villes sont réelles, les hôtels ne le sont pas.

## Contenu
- 9 pages : couverture, accueil, synthèse groupe, encaissement par période, exploitation, puis 4 vues de l'hôtel choisi (Synthèse, TO & Agences, Direct, Par partenaire).
- Choix de l'hôtel : menu de gauche ou carte de l'accueil. Chaque bouton applique un signet qui règle un segment masqué, synchronisé sur les 4 pages hôtel.
- 8 hôtels, 2 090 chambres, janvier 2024 à décembre 2026, 6 000 dossiers, 42 000 échéances.
- Montants en dinars tunisiens (DT), hors TVA et hors taxe de séjour.

## Télécharger
[Télécharger le dépôt complet (ZIP)](https://github.com/khaledbelhaj/khaledbelhaj/archive/refs/heads/main.zip), l'extraire, puis ouvrir le dossier `portfolios/langoustine-hotels`.

## Ouvrir le rapport
1. Ouvrir `Langoustine_Rapport_DG.pbip` dans Power BI Desktop (version récente, 2026).
2. Rien à régler : le paramètre `DossierDonnees` lit les CSV de ce dépôt. Si Power BI demande un accès, choisir « Anonyme ».
   Pour travailler hors ligne, y mettre le dossier local des CSV, **avec la barre finale**, par exemple `C:\MesProjets\langoustine\data\`.
3. *Accueil > Actualiser*.
4. Le visuel **HTML Content** (Daniel Marsh-Patrick, AppSource) se télécharge à l'ouverture : une connexion internet est nécessaire.

## Personnaliser
- Nom : mesure `Nom du groupe` (Langoustine Hotels) et mesure `Enseigne des hôtels` (Langoustine Hotel, devant la ville).
- Couleurs des visuels natifs : thème `Mediterranee_et_Sable.json`. Couleurs des visuels HTML : feuilles de style au début de chaque mesure HTML.
- Données : `python generer_donnees.py` régénère les CSV et les contrôle (aucune dépendance).
- Photos : `design/photos/` ; `python design/photos.py` (nécessite Pillow) les recadre et les écrit dans `data/ref_photos.csv`. Pour changer une photo : garder le même nom de fichier, relancer le script, actualiser.
- Logo : `design/logo.py`. Auteurs des photos : `CREDITS.md`.

## Définitions
| Indicateur | Calcul |
|---|---|
| Taux d'occupation | nuitées vendues / nuitées disponibles, tous canaux |
| ADR | chiffre d'affaires hébergement / nuitées vendues |
| RevPAR | chiffre d'affaires hébergement / nuitées disponibles |
| ADR net | ADR après commissions des OTA et agences |
| Contrat consommé | nuitées consommées / nuitées contractualisées |
| Taux d'encaissement | échéances payées / échéances échues, **en nombre** |
| P1 à P7 | échéances du dossier, de l'acompte au solde |

## Limites connues
- Le visuel HTML Content n'est pas certifié : il ne s'affiche ni dans l'export PDF/PowerPoint du service, ni dans les abonnements par e-mail.
- Les pages HTML ne filtrent pas les autres visuels par clic ; la navigation passe par les boutons.

---
<img src="design/gold_report.png" alt="GOLD REPORT Consulting" height="70">

Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

[Retour au profil](../../README.md)
