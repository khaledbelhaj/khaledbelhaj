-- Setup for every query in this library. Run from the repository root.
-- Engine used for testing: DuckDB (free, single file). See README.md for the T-SQL differences.
-- Source: portfolios/medivia-analytics/data (synthetic data, seeded generator, no real company).
CREATE OR REPLACE VIEW sales AS
SELECT "Entry No_" AS entry_no, "Item No_" AS item_no, "ID CLIENTS" AS customer_id,
       CAST("Posting Date" AS DATE) AS posting_date, "Document No_" AS document_no,
       -"Invoiced Quantity" AS qty,                     -- the ERP books outbound stock as negative
       "Sales Amount (Actual)" AS amount, -"Cost Amount (Actual)" AS cost
FROM read_csv('portfolios/medivia-analytics/data/fact_value_entry.csv');

CREATE OR REPLACE VIEW customer AS
SELECT "ID CLIENTS" AS customer_id, "Name" AS customer_name, "City" AS city, "County" AS region,
       CASE WHEN "ID CLIENTS" LIKE 'H%' THEN 'HOPITAUX'
            WHEN "ID CLIENTS" LIKE '%/O' THEN 'OFFICINES'
            WHEN "ID CLIENTS" = 'CTR-01' THEN 'CENTRALE'
            WHEN "ID CLIENTS" LIKE 'E%' THEN 'EXPORT'
            WHEN "ID CLIENTS" LIKE '%/C' THEN 'CLINIQUES'
            WHEN "ID CLIENTS" LIKE '%/G' THEN 'GROSSISTE' ELSE 'A DETERMINER' END AS segment
FROM read_csv('portfolios/medivia-analytics/data/dim_customer.csv');

CREATE OR REPLACE VIEW article AS
SELECT a."CODE A" AS item_no, a."Description A" AS item_name, a."Code famille" AS family_code,
       f."Désignation F" AS family, g."Désignation GF" AS product_line, a."Item Category Code" AS category_code
FROM read_csv('portfolios/medivia-analytics/data/dim_articles.csv') a
LEFT JOIN read_csv('portfolios/medivia-analytics/data/dim_famille_article.csv') f ON f."Code FAMILLE" = a."Code famille"
LEFT JOIN read_csv('portfolios/medivia-analytics/data/dim_grande_famille.csv') g ON g."Code GF" = a."Code Grande Famille";

CREATE OR REPLACE VIEW receivable AS
SELECT "Entry No_" AS entry_no, "ID CLIENTS" AS customer_id, "Document No_" AS document_no,
       CAST("Posting Date" AS DATE) AS posting_date, CAST("Due Date" AS DATE) AS due_date, "Montant DS" AS amount
FROM read_csv('portfolios/medivia-analytics/data/fact_customer_montant_ds.csv');

CREATE OR REPLACE VIEW stock AS
SELECT "Item No_" AS item_no, CAST("Posting Date" AS DATE) AS posting_date,
       "Remaining Quantity" AS qty, "Location Code" AS location_code
FROM read_csv('portfolios/medivia-analytics/data/fact_stock.csv');
