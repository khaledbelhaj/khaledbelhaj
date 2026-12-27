# Power Query library · 30 reusable M functions

Small functions for the problems that break refreshes: regional formats, moving headers, duplicate keys, changing schemas.

## Use one

1. Open the `.pq` file and copy its content.
2. In Power Query: **New source → Blank query → Advanced editor**, then paste.
3. Rename the query with the function name, `fxCleanText` for example.
4. Run the example from the file header and compare with the expected value.

**Prerequisites:** Power BI Desktop or Excel 365. No add-in.

## Validation status

- **Syntax:** every file was parsed with Microsoft's [powerquery-parser](https://github.com/microsoft/powerquery-parser). No error.
- **Execution:** expected values come from reading the code. Run the example before using a function in production.

### [Transformations](transformations/README.md)

| # | Function | Level | Purpose |
|---|---|---|---|
| 09 | [fxDateTable](transformations/fxDateTable.pq) | Intermediate | Generate a complete date table. |
| 10 | [fxUnpivotMonths](transformations/fxUnpivotMonths.pq) | Intermediate | Turn month columns into rows. |
| 11 | [fxFillDownGroups](transformations/fxFillDownGroups.pq) | Beginner | Repeat a group label exported only once. |
| 12 | [fxPromoteAfterMarker](transformations/fxPromoteAfterMarker.pq) | Intermediate | Skip a variable number of title rows above the headers. |
| 13 | [fxRunningTotal](transformations/fxRunningTotal.pq) | Advanced | Add a running total without a quadratic loop. |
| 14 | [fxTopNOthers](transformations/fxTopNOthers.pq) | Advanced | Keep the N largest rows and group the rest. |
| 15 | [fxSplitToRows](transformations/fxSplitToRows.pq) | Beginner | Split a multi-value cell into rows. |
| 16 | [fxPivotSafe](transformations/fxPivotSafe.pq) | Intermediate | Pivot attributes and sum duplicates instead of failing. |

### [Custom functions](custom-functions/README.md)

| # | Function | Level | Purpose |
|---|---|---|---|
| 01 | [fxCleanText](custom-functions/fxCleanText.pq) | Beginner | Trim, remove control characters and collapse repeated spaces. |
| 02 | [fxParseAmount](custom-functions/fxParseAmount.pq) | Intermediate | Convert amounts typed as 1 234,50 or 1,234.50 into numbers. |
| 03 | [fxParseDateSafe](custom-functions/fxParseDateSafe.pq) | Intermediate | Parse day-first dates and return null instead of an error. |
| 04 | [fxFiscalYear](custom-functions/fxFiscalYear.pq) | Beginner | Label the fiscal year of a date for any starting month. |
| 05 | [fxWorkingDays](custom-functions/fxWorkingDays.pq) | Intermediate | Count working days between two dates, inclusive, with a holiday list. |
| 06 | [fxBand](custom-functions/fxBand.pq) | Beginner | Assign a value to a labelled band. |
| 07 | [fxMask](custom-functions/fxMask.pq) | Intermediate | Mask an identifier but keep the last characters. |
| 08 | [fxSurrogateKey](custom-functions/fxSurrogateKey.pq) | Intermediate | Build a readable composite key. |

### [Data quality](data-quality/README.md)

| # | Function | Level | Purpose |
|---|---|---|---|
| 17 | [fxAssertUnique](data-quality/fxAssertUnique.pq) | Intermediate | Stop the refresh when the declared key is duplicated. |
| 18 | [fxErrorReport](data-quality/fxErrorReport.pq) | Advanced | List the rows in error with their message. |
| 19 | [fxProfile](data-quality/fxProfile.pq) | Intermediate | Compact profile of every column. |
| 20 | [fxCheckTotal](data-quality/fxCheckTotal.pq) | Intermediate | Compare the loaded total with a control total. |
| 21 | [fxMissingKeys](data-quality/fxMissingKeys.pq) | Intermediate | Return fact keys that do not exist in the dimension. |
| 22 | [fxRequireColumns](data-quality/fxRequireColumns.pq) | Beginner | Check that the expected columns are present. |
| 23 | [fxOutlierFlag](data-quality/fxOutlierFlag.pq) | Advanced | Flag values outside the interquartile range. |

### [Automation](automation/README.md)

| # | Function | Level | Purpose |
|---|---|---|---|
| 24 | [fxLoadCsv](automation/fxLoadCsv.pq) | Beginner | Load a CSV with explicit encoding, separator and types. |
| 25 | [fxCombineFolder](automation/fxCombineFolder.pq) | Intermediate | Combine every CSV of a folder and keep the file name. |
| 26 | [fxGetPaged](automation/fxGetPaged.pq) | Advanced | Read every page of a JSON API. |
| 27 | [fxRetry](automation/fxRetry.pq) | Advanced | Retry a call with a growing delay. |
| 28 | [fxIncrementalFilter](automation/fxIncrementalFilter.pq) | Intermediate | Filter that folds for incremental refresh. |
| 29 | [fxRefreshStamp](automation/fxRefreshStamp.pq) | Beginner | One-row table with the refresh time in Tunis. |
| 30 | [fxEnvironment](automation/fxEnvironment.pq) | Intermediate | Switch between development and production sources. |

[Back to profile](../README.md)
