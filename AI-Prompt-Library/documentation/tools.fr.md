# Ce que chaque outil d'IA accepte

[Bibliothèque](../README.fr.md) · [English](tools.md)

Vérifié sur les pages officielles le 27 décembre 2026. Ces limites changent souvent. Ouvrez la source avant de décider.

<!-- auto:tools -->
| Outil | Point fort | Données acceptées | Limite à connaître | Source |
|---|---|---|---|---|
| **ChatGPT** | Analyse de fichiers avec un environnement Python. | Excel, CSV, PDF, JSON. Jusqu'à 10 fichiers par conversation, 512 Mo par fichier, environ 50 Mo pour un tableur. | L'environnement de calcul n'a pas d'accès réseau sortant. | [Page officielle](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt) |
| **Claude** | Documents longs, et création de fichiers Excel, PowerPoint, Word et PDF. | Jusqu'à 20 fichiers par conversation. Un fichier Excel exige l'exécution de code et la création de fichiers activées. | 30 Mo par fichier dans l'environnement de création de fichiers. | [Page officielle](https://support.claude.com/en/articles/8241126-upload-files-to-claude) |
| **Gemini** | Fichiers, images et vidéos dans une même demande. | Jusqu'à 10 fichiers par demande, 100 Mo chacun, 2 Go pour une vidéo. | Dans une organisation, l'accès à Drive dépend de l'administrateur. | [Page officielle](https://support.google.com/gemini/answer/14903178) |
| **Microsoft Copilot** | Questions générales, rédaction, recherche sur le web. | Le contenu que vous collez, ouvrez ou joignez. | Sans licence Microsoft 365 Copilot, pas d'accès aux données de l'organisation. | [Page officielle](https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365) |
| **Copilot for Microsoft 365** | Vos e-mails, réunions et fichiers, dans la limite de vos droits. | Données de travail reliées par Microsoft Graph, plus le web. | Licence dédiée. Un partage trop large rend visible ce qui ne devrait pas l'être. | [Page officielle](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-overview) |
| **Copilot in Excel** | Travaille directement dans le classeur ouvert. | Classeur .xlsx ouvert, avec calcul automatique. | Il peut appliquer une modification sans demander d'accord. Travaillez sur une copie. | [Page officielle](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel) |
| **Copilot in Power BI** | Questions sur un modèle, pages de rapport, aide au DAX. | Modèle sémantique ouvert, avec des noms et descriptions clairs. | Capacité Fabric F2 ou Premium P1 au minimum, réglage administrateur, 10 000 caractères par demande. | [Page officielle](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction) |
| **Copilot Studio** | Création d'agents avec sources, outils et règles. | Jusqu'à 500 sources de connaissances par agent, fichiers jusqu'à 512 Mo. | Un fichier SharePoint de plus de 7 Mo exige une licence Microsoft 365 Copilot dans le tenant. | [Page officielle](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas) |
<!-- /auto -->

**Comment choisir.** Un fichier à calculer : un outil qui exécute du code. Vos e-mails et réunions : Copilot pour Microsoft 365, avec licence. Le classeur ouvert : Copilot dans Excel, sur une copie. Un modèle publié : Copilot dans Power BI, une fois la capacité et les réglages en place.

Le site ajoute au prompt une consigne propre à l'outil choisi.
