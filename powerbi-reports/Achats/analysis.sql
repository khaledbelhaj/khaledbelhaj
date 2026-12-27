-- Achats | Exécuté avec DuckDB. Lancer depuis ce dossier.
CREATE OR REPLACE VIEW faits AS SELECT * FROM read_csv('dataset.csv');

-- 1. Taux de livraisons en retard 2025 par Fournisseur
SELECT Fournisseur, SUM(Retards) AS num, SUM(Livraisons) AS den, ROUND(100.0 * SUM(Retards) / SUM(Livraisons), 2) AS taux_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Fournisseur ORDER BY taux_pct DESC;

-- 2. Où le taux a-t-il le plus changé entre les deux semestres 2025 ?
-- Résultat attendu en tête : Matières / Cap Bon, 7,59 puis 18,83
SELECT Categorie, Fournisseur,
       ROUND(100.0 * SUM(CASE WHEN Mois < DATE '2025-07-01' THEN Retards END) / SUM(CASE WHEN Mois < DATE '2025-07-01' THEN Livraisons END), 2) AS s1_pct,
       ROUND(100.0 * SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN Retards END) / SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN Livraisons END), 2) AS s2_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Categorie, Fournisseur ORDER BY ABS(s2_pct - s1_pct) DESC LIMIT 3;

-- 3. Tendance et écart avec le même mois de 2024, en points
WITH m AS (SELECT Mois, 100.0 * SUM(Retards) / SUM(Livraisons) AS taux FROM faits GROUP BY Mois)
SELECT Mois, ROUND(taux, 2) AS taux_pct, ROUND(taux - LAG(taux, 12) OVER (ORDER BY Mois), 2) AS ecart_n1_points
FROM m ORDER BY Mois DESC LIMIT 6;
