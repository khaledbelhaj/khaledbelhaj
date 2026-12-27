-- Commerce | Exécuté avec DuckDB. Lancer depuis ce dossier.
CREATE OR REPLACE VIEW faits AS SELECT * FROM read_csv('dataset.csv');

-- 1. Taux de conversion 2025 par Format
SELECT Format, SUM(Acheteurs) AS num, SUM(Visiteurs) AS den, ROUND(100.0 * SUM(Acheteurs) / SUM(Visiteurs), 2) AS taux_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Format ORDER BY taux_pct ASC;

-- 2. Où le taux a-t-il le plus changé entre les deux semestres 2025 ?
-- Résultat attendu en tête : Sahel / Galerie, 19,33 puis 10,62
SELECT Region, Format,
       ROUND(100.0 * SUM(CASE WHEN Mois < DATE '2025-07-01' THEN Acheteurs END) / SUM(CASE WHEN Mois < DATE '2025-07-01' THEN Visiteurs END), 2) AS s1_pct,
       ROUND(100.0 * SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN Acheteurs END) / SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN Visiteurs END), 2) AS s2_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Region, Format ORDER BY ABS(s2_pct - s1_pct) DESC LIMIT 3;

-- 3. Tendance et écart avec le même mois de 2024, en points
WITH m AS (SELECT Mois, 100.0 * SUM(Acheteurs) / SUM(Visiteurs) AS taux FROM faits GROUP BY Mois)
SELECT Mois, ROUND(taux, 2) AS taux_pct, ROUND(taux - LAG(taux, 12) OVER (ORDER BY Mois), 2) AS ecart_n1_points
FROM m ORDER BY Mois DESC LIMIT 6;
