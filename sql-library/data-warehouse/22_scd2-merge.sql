-- Slowly changing dimension, type 2
-- Objective: Keep history when a customer changes region.
-- Level: Advanced | Prerequisite: ../00_setup.sql
-- Common mistake: Overwriting the row (type 1) moves past sales to the new region.
-- Good practice: Facts must store the surrogate key, not the business key.
WITH dim AS (SELECT * FROM (VALUES (1, 'C1', 'Nord-Est', DATE '2024-01-01', DATE '9999-12-31'), (2, 'C2', 'Sud-Est', DATE '2024-01-01', DATE '9999-12-31')) v(sk, customer_id, region, valid_from, valid_to)),
src AS (SELECT * FROM (VALUES ('C1', 'Grand Tunis'), ('C2', 'Sud-Est'), ('C3', 'Centre-Est')) v(customer_id, region)),
closed AS (
  SELECT d.sk, d.customer_id, d.region, d.valid_from,
         CASE WHEN s.region <> d.region THEN DATE '2026-06-30' ELSE d.valid_to END AS valid_to
  FROM dim d LEFT JOIN src s ON s.customer_id = d.customer_id),
added AS (
  SELECT 2 + ROW_NUMBER() OVER (ORDER BY s.customer_id) AS sk, s.customer_id, s.region, DATE '2026-07-01' AS valid_from, DATE '9999-12-31' AS valid_to
  FROM src s LEFT JOIN dim d ON d.customer_id = s.customer_id WHERE d.customer_id IS NULL OR d.region <> s.region)
SELECT * FROM closed UNION ALL SELECT * FROM added ORDER BY customer_id, valid_from;
