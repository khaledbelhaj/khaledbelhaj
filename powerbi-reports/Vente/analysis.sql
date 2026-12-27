-- Vente | Exécuté avec DuckDB. Lancer depuis ce dossier.
CREATE OR REPLACE VIEW faits AS SELECT * FROM read_csv('dataset.csv');

-- 1. Taux de marge 2025 par Gamme
SELECT Gamme, SUM(MargeBrute) AS num, SUM(CANet) AS den, ROUND(100.0 * SUM(MargeBrute) / SUM(CANet), 2) AS taux_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Gamme ORDER BY taux_pct ASC;

-- 2. Où le taux a-t-il le plus changé entre les deux semestres 2025 ?
-- Résultat attendu en tête : Centre / Pro, 32,74 puis 19,60
SELECT Region, Gamme,
       ROUND(100.0 * SUM(CASE WHEN Mois < DATE '2025-07-01' THEN MargeBrute END) / SUM(CASE WHEN Mois < DATE '2025-07-01' THEN CANet END), 2) AS s1_pct,
       ROUND(100.0 * SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN MargeBrute END) / SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN CANet END), 2) AS s2_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Region, Gamme ORDER BY ABS(s2_pct - s1_pct) DESC LIMIT 3;

-- 3. Tendance et écart avec le même mois de 2024, en points
WITH m AS (SELECT Mois, 100.0 * SUM(MargeBrute) / SUM(CANet) AS taux FROM faits GROUP BY Mois)
SELECT Mois, ROUND(taux, 2) AS taux_pct, ROUND(taux - LAG(taux, 12) OVER (ORDER BY Mois), 2) AS ecart_n1_points
FROM m ORDER BY Mois DESC LIMIT 6;
