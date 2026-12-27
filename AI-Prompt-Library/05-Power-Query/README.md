![Power Query](../images/covers/05-Power-Query.svg)

**English** · [Français](README.fr.md) · [Library](../README.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=05-Power-Query)

# Power Query

Import, clean and secure data with the M language, in Excel and Power BI.

**Contents** · [Beginner (3)](#beginner) · [Intermediate (9)](#intermediate) · [Expert (6)](#expert) · [Usage example](#usage-example) · [Expected results](#expected-results) · [Common mistakes](#common-mistakes) · [Khaled Belhaj's advice](#khaled-belhajs-advice) · [Complementary categories](#complementary-categories)

## Beginner

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PQ-001](prompts/GR-PQ-001.md) | **Clean an imported table step by step**<br>Turn a raw export into a typed table with readable steps. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-PQ-007](prompts/GR-PQ-007.md) | **Decide what to do with null values**<br>Choose for each column whether to keep, replace, fill or reject null values. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |
| [GR-PQ-015](prompts/GR-PQ-015.md) | **Explain an inherited M query**<br>Understand a query written by someone else before touching it. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |

## Intermediate

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PQ-002](prompts/GR-PQ-002.md) | **Consolidate a folder of inconsistent Excel files**<br>Combine monthly files whose columns or sheets vary. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PQ-003](prompts/GR-PQ-003.md) | **Isolate row errors without blocking refresh**<br>Load valid rows and keep failing rows visible and explained. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PQ-004](prompts/GR-PQ-004.md) | **Flatten nested JSON into tables**<br>Convert a JSON response into one or several tables at the right grain. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PQ-005](prompts/GR-PQ-005.md) | **Extract PDF tables and verify the import**<br>Retrieve a table spread over several pages and prove that no row is missing. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-008](prompts/GR-PQ-008.md) | **Detect anomalies while loading**<br>Flag suspicious rows before they reach the model. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PQ-010](prompts/GR-PQ-010.md) | **Generate a full dynamic calendar**<br>Produce a gap-free date table with fiscal year and bilingual labels. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PQ-011](prompts/GR-PQ-011.md) | **Unpivot a cross-tab with two header rows**<br>Turn a table made for reading into a usable one. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PQ-013](prompts/GR-PQ-013.md) | **Parameterise sources to move from test to production**<br>Switch environments without editing every query. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-PQ-017](prompts/GR-PQ-017.md) | **Merge queries without multiplying rows**<br>Choose the right join and prove that the grain is preserved. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |

## Expert

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PQ-006](prompts/GR-PQ-006.md) | **Write a documented custom M function**<br>Create a reusable function with types, defaults and a clear error message. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-009](prompts/GR-PQ-009.md) | **Restore query folding**<br>Have the source run the transformations instead of the desktop or gateway. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PQ-012](prompts/GR-PQ-012.md) | **Match two lists with fuzzy matching**<br>Match names written differently, with a visible confidence level. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-014](prompts/GR-PQ-014.md) | **Read a paginated API properly**<br>Retrieve every page of an API without duplicates or an endless loop. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-016](prompts/GR-PQ-016.md) | **Set up incremental refresh**<br>Reload recent data only and keep history stable. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PQ-018](prompts/GR-PQ-018.md) | **Build a clean dimension from a dirty column**<br>Replace hundreds of variants with a maintainable mapping table. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |

## Usage example

Open [GR-PQ-001](prompts/GR-PQ-001.md), copy the English prompt, then replace the variables.

**Clean an imported table step by step**

- Objective: Turn a raw export into a typed table with readable steps.
- Result with fictitious data: `Table.TransformColumns(Source, {{"city", each Text.Proper(Text.Trim(_)), type text}})` turns "TUNIS" and "tunis" into "Tunis".
- Check: Compare row count and one column total before and after.

## Expected results

A commented M query, ready to paste into the advanced editor.

## Common mistakes

- Depending on column position.
- Ignoring error rows.
- Guessing locale settings.

## Khaled Belhaj's advice

> Count rows in and out. An unexplained difference is a defect.

## Complementary categories

- [DAX](../06-DAX/README.md) · Write and understand DAX measures that are right in detail and at total level.
- [Excel](../04-Excel/README.md) · Write, fix and secure workbooks, with an Excel 2016 solution whenever a recent function is used.
- [SQL](../07-SQL/README.md) · Query, check and document a database with verifiable queries.
