-- Qualité | Exécuté avec DuckDB. Lancer depuis ce dossier.
CREATE OR REPLACE VIEW faits AS SELECT * FROM read_csv('dataset.csv');

-- 1. Taux de non-conformité 2025 par Ligne
SELECT Ligne, SUM(PiecesNC) AS num, SUM(PiecesControlees) AS den, ROUND(100.0 * SUM(PiecesNC) / SUM(PiecesControlees), 2) AS taux_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Ligne ORDER BY taux_pct DESC;

-- 2. Où le taux a-t-il le plus changé entre les deux semestres 2025 ?
-- Résultat attendu en tête : Sfax / Peinture, 1,91 puis 4,44
SELECT Usine, Ligne,
       ROUND(100.0 * SUM(CASE WHEN Mois < DATE '2025-07-01' THEN PiecesNC END) / SUM(CASE WHEN Mois < DATE '2025-07-01' THEN PiecesControlees END), 2) AS s1_pct,
       ROUND(100.0 * SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN PiecesNC END) / SUM(CASE WHEN Mois >= DATE '2025-07-01' THEN PiecesControlees END), 2) AS s2_pct
FROM faits WHERE Mois >= DATE '2025-01-01' GROUP BY Usine, Ligne ORDER BY ABS(s2_pct - s1_pct) DESC LIMIT 3;

-- 3. Tendance et écart avec le même mois de 2024, en points
WITH m AS (SELECT Mois, 100.0 * SUM(PiecesNC) / SUM(PiecesControlees) AS taux FROM faits GROUP BY Mois)
SELECT Mois, ROUND(taux, 2) AS taux_pct, ROUND(taux - LAG(taux, 12) OVER (ORDER BY Mois), 2) AS ecart_n1_points
FROM m ORDER BY Mois DESC LIMIT 6;
