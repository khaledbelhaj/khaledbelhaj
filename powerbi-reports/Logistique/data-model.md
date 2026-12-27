# Logistique · Modèle de données

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

```mermaid
erDiagram
    CALENDRIER ||--o{ FAITS : "Date = Mois"
    FAITS {
        date Mois
        text Zone
        text Transporteur
        number CommandesDues
        number CompletesATemps
        number CoutTransport
        number Colis
    }
    CALENDRIER {
        date Date PK
        int Annee
        int Mois
    }
```

**Grain :** une ligne par mois, Zone et Transporteur. Soit 24 × 3 × 4 = 288 lignes, de janvier 2024 à décembre 2025.

## Table Calendrier

```dax
Calendrier =
ADDCOLUMNS (
    CALENDAR ( DATE ( 2024, 1, 1 ), DATE ( 2025, 12, 31 ) ),
    "Année", YEAR ( [Date] ),
    "Mois num", MONTH ( [Date] ),
    "Mois", FORMAT ( [Date], "MMM", "fr-FR" )
)
```

Triez `Mois` par `Mois num`, marquez la table comme table de dates, puis reliez `Calendrier[Date]` à `Faits[Mois]` en 1 à plusieurs, sens unique.

## Pourquoi pas de dimensions Zone et Transporteur ?

Avec 3 et 4 valeurs sans attribut, elles resteraient des listes. Créez-les dès qu'un attribut apparaît (responsable, adresse, capacité) ou qu'une seconde table de faits les partage.
