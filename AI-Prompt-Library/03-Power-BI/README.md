![Power BI](../images/covers/03-Power-BI.svg)

**English** · [Français](README.fr.md) · [Library](../README.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=03-Power-BI)

# Power BI

Design, audit and run reliable Power BI reports, from first scoping to workspace governance.

**Contents** · [Intermediate (15)](#intermediate) · [Expert (15)](#expert) · [Usage example](#usage-example) · [Expected results](#expected-results) · [Common mistakes](#common-mistakes) · [Khaled Belhaj's advice](#khaled-belhajs-advice) · [Complementary categories](#complementary-categories)

## Intermediate

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PBI-001](prompts/GR-PBI-001.md) | **Design a star schema from raw tables**<br>Move from a list of tables to a clear model: facts, dimensions, grain and relationships. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-002](prompts/GR-PBI-002.md) | **Audit a model's relationships**<br>Find wrong, useless or dangerous relationships, ranked by severity. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-003](prompts/GR-PBI-003.md) | **Reduce expensive cardinalities**<br>Identify the columns that weigh the model down and decide their fate. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-007](prompts/GR-PBI-007.md) | **Create dimensions shared across reports**<br>Define one customer, product or date dimension that every department accepts. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-010](prompts/GR-PBI-010.md) | **Document a semantic model**<br>Produce a business-readable dictionary from metadata. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-011](prompts/GR-PBI-011.md) | **Make a model understandable to Copilot**<br>Prepare names, descriptions and synonyms so that AI queries the right field. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-013](prompts/GR-PBI-013.md) | **Handle orphan keys and the blank row**<br>Understand where the "(Blank)" row comes from and remove it at the source. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-017](prompts/GR-PBI-017.md) | **Shrink a model**<br>Make a model lighter without removing useful information. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-019](prompts/GR-PBI-019.md) | **Interpret a Performance Analyzer export**<br>Know where a page's time goes: DAX query, display or waiting. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-020](prompts/GR-PBI-020.md) | **Diagnose a refresh failure**<br>Find why a refresh failed and stop it happening again. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-023](prompts/GR-PBI-023.md) | **Set up proportionate Power BI governance**<br>Define simple rules for workspaces, roles and certification. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |
| [GR-PBI-024](prompts/GR-PBI-024.md) | **Write a report's technical documentation**<br>Let another developer take over the report without its author. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-025](prompts/GR-PBI-025.md) | **Check a report before go-live**<br>Decide "publish" or "fix" from factual checks. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |
| [GR-PBI-027](prompts/GR-PBI-027.md) | **Explain a gap between two reports**<br>Find why two reports give two figures for the same KPI. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-029](prompts/GR-PBI-029.md) | **Prepare a useful Power BI support ticket**<br>Describe a problem so that it is solved in the first exchange. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |

## Expert

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PBI-004](prompts/GR-PBI-004.md) | **Resolve an ambiguous relationship**<br>Remove the multiple paths that make a result unpredictable. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-005](prompts/GR-PBI-005.md) | **Manage dimension history (SCD)**<br>Choose between overwriting and keeping history for an attribute, then implement it. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-006](prompts/GR-PBI-006.md) | **Connect two fact tables without distorting totals**<br>Compare facts at different grains, such as sales and budget. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-008](prompts/GR-PBI-008.md) | **Set up a bridge table**<br>Handle a many-to-many relationship without invisible double counting. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-009](prompts/GR-PBI-009.md) | **Decide on a composite model**<br>Choose between Import, DirectQuery, Dual and Direct Lake based on real needs. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-012](prompts/GR-PBI-012.md) | **Model a ragged hierarchy**<br>Display an organisation chart or chart of accounts with varying depth. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-014](prompts/GR-PBI-014.md) | **Merge several PBIX files into one shared model**<br>Replace copied models with one semantic model and connected reports. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-015](prompts/GR-PBI-015.md) | **Run a full audit of a Power BI model**<br>Get a ranked diagnosis of an existing model with a realistic action plan. | ChatGPT, Claude, Gemini, Microsoft Copilot | 12 min |
| [GR-PBI-016](prompts/GR-PBI-016.md) | **Audit a DAX measure library**<br>Spot wrong, fragile, duplicated or unused measures. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-018](prompts/GR-PBI-018.md) | **Optimise a DirectQuery report**<br>Make a DirectQuery report usable by cutting the number and cost of queries. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-021](prompts/GR-PBI-021.md) | **Design and test row-level security**<br>Guarantee that people see their data and nothing else, with proof. | ChatGPT, Claude, Gemini, Microsoft Copilot | 11 min |
| [GR-PBI-022](prompts/GR-PBI-022.md) | **Hide sensitive columns with OLS**<br>Protect salaries or margins while keeping a single model. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-026](prompts/GR-PBI-026.md) | **Compare two versions of a model**<br>Review the changes between two TMDL versions before accepting them. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-028](prompts/GR-PBI-028.md) | **Plan the move to PBIP and Git**<br>Move from a shared PBIX file to a versioned, reviewable project. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-030](prompts/GR-PBI-030.md) | **Measure real report usage**<br>Decide which reports to keep, improve or retire from viewing data. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |

## Usage example

Open [GR-PBI-001](prompts/GR-PBI-001.md), copy the English prompt, then replace the variables.

**Design a star schema from raw tables**

- Objective: Move from a list of tables to a clear model: facts, dimensions, grain and relationships.
- Result with fictitious data: Sales: one row = one product in one order. Dimensions: Date, Customer, Product. Unanswered question: stock, for lack of a source.
- Check: Answer three business questions with the model without creating a table.

## Expected results

A model diagnosis, a page plan or a procedure to run in Power BI Desktop.

## Common mistakes

- Starting with visuals.
- Forgetting to supply relationships.
- Publishing without reconciling a total.

## Khaled Belhaj's advice

> Always reconcile one total with a known source before discussing a chart.

## Complementary categories

- [DAX](../06-DAX/README.md) · Write and understand DAX measures that are right in detail and at total level.
- [Power Query](../05-Power-Query/README.md) · Import, clean and secure data with the M language, in Excel and Power BI.
- [Data Visualization](../20-Data-Visualization/README.md) · Choose the right form, guide reading and make reports accessible.
