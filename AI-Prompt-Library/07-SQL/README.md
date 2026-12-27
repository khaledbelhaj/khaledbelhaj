![SQL](../images/covers/07-SQL.svg)

**English** · [Français](README.fr.md) · [Library](../README.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=07-SQL)

# SQL

Query, check and document a database with verifiable queries.

**Contents** · [Beginner (2)](#beginner) · [Intermediate (8)](#intermediate) · [Expert (4)](#expert) · [Usage example](#usage-example) · [Expected results](#expected-results) · [Common mistakes](#common-mistakes) · [Khaled Belhaj's advice](#khaled-belhajs-advice) · [Complementary categories](#complementary-categories)

## Beginner

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-SQL-001](prompts/GR-SQL-001.md) | **Turn a business question into a SQL query**<br>Get an accurate query for a given dialect, with its logic explained. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |
| [GR-SQL-006](prompts/GR-SQL-006.md) | **Explain a complex SQL query**<br>Understand an existing query and spot its traps. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |

## Intermediate

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-SQL-002](prompts/GR-SQL-002.md) | **Deduplicate a table with a clear rule**<br>Keep a single row per key using an explained priority. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-003](prompts/GR-SQL-003.md) | **Compute running totals and ranks with window functions**<br>Produce running total, share and rank without repeated subqueries. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-SQL-004](prompts/GR-SQL-004.md) | **Compare two periods in a single query**<br>Show period, reference, gap and change, missing months included. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-007](prompts/GR-SQL-007.md) | **Write SQL data quality tests**<br>Build a set of tests that flag a table's defects. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-SQL-008](prompts/GR-SQL-008.md) | **Convert a query from one dialect to another**<br>Migrate a query without changing its result. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-SQL-010](prompts/GR-SQL-010.md) | **Find missing records between two tables**<br>List the gaps between two systems meant to hold the same data. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-012](prompts/GR-SQL-012.md) | **Make an update query safe**<br>Prepare a controlled, reversible UPDATE or DELETE. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-014](prompts/GR-SQL-014.md) | **Generate a SQL test dataset**<br>Create consistent fictitious tables to try queries. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |

## Expert

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-SQL-005](prompts/GR-SQL-005.md) | **Optimise a query from its plan**<br>Reduce a query's time based on its execution plan. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-SQL-009](prompts/GR-SQL-009.md) | **Build a reporting view for Power BI**<br>Give Power BI a clean, stable and documented source. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-SQL-011](prompts/GR-SQL-011.md) | **Walk a hierarchy with a recursive query**<br>Unroll an organisation chart, a bill of materials or a chart of accounts. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-SQL-013](prompts/GR-SQL-013.md) | **Analyse a funnel or an event sequence**<br>Measure how many items move from one step to the next and how fast. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |

## Usage example

Open [GR-SQL-001](prompts/GR-SQL-001.md), copy the English prompt, then replace the variables.

**Turn a business question into a SQL query**

- Objective: Get an accurate query for a given dialect, with its logic explained.
- Result with fictitious data: `SELECT c.region, SUM(s.net_amount) AS sales FROM sales s JOIN customers c ON c.customer_id = s.customer_id GROUP BY c.region ORDER BY sales DESC;`
- Check: The regional total equals the table sum without the join.

## Expected results

A commented query, its check and the effect of each join.

## Common mistakes

- Not giving the dialect.
- Hiding a duplicate with DISTINCT.
- Testing in production.

## Khaled Belhaj's advice

> Count rows before and after every join.

## Complementary categories

- [Power Query](../05-Power-Query/README.md) · Import, clean and secure data with the M language, in Excel and Power BI.
- [Data Analysis](../08-Data-Analysis/README.md) · Explore, explain and conclude with method, without over-interpreting.
- [Power BI](../03-Power-BI/README.md) · Design, audit and run reliable Power BI reports, from first scoping to workspace governance.
