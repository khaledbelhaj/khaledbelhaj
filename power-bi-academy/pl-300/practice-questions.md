# PL-300 · 50 original practice questions

Written for teaching. **These are not exam questions**, and none comes from an exam, a dump or a candidate's memory.

The weights follow Microsoft's [study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300), skills measured as of 20 April 2026.

**How to use them.** Answer the 50 questions in 75 minutes without opening the answers. Then note, for each mistake, whether you lacked knowledge or misread the question.

| Score | Next step |
|---|---|
| 42 or more | Take Microsoft's official Practice Assessment |
| 32 to 41 | Review the weak domain with the [study plan](README.md) |
| Below 32 | Return to the [intermediate path](../intermediate/README.md) and practise in Desktop |

These thresholds are a teaching guide. They do not predict an exam result.

## Prepare the data (25–30%)

**1.** A folder receives one CSV per month with identical columns. New files must be included at the next refresh without editing the query. What do you use?

- A. The Folder connector with Combine files
- B. Enter data
- C. One Text/CSV query per month, then Append
- D. A Web connector to the folder

<details><summary>Answer</summary>

**A. The Folder connector with Combine files.** The Folder connector lists files at refresh time. Separate queries need a manual change every month.

</details>

**2.** A column profile shows 1,000 distinct values, but the table has 80,000 rows. What should you check first?

- A. Whether profiling is based on the first 1,000 rows
- B. Whether the column is hidden
- C. Whether the relationship is active
- D. Whether the column is sorted

<details><summary>Answer</summary>

**A. Whether profiling is based on the first 1,000 rows.** By default, Power Query profiles the first 1,000 rows. Switch to the entire data set in the status bar.

</details>

**3.** A date column contains 31/01/2026 and refresh fails only on a server set to US English. What is the most reliable fix?

- A. Set the column to text
- B. Change the type using the French locale
- C. Replace / with -
- D. Remove rows with errors

<details><summary>Answer</summary>

**B. Change the type using the French locale.** Using locale states how the text must be read, whatever the machine settings. Removing errors loses data.

</details>

**4.** You need the last purchase date from Orders on each Customer row in Power Query, loading as little data as possible. What do you do?

- A. Append Orders to Customer
- B. Group Orders by customer with a maximum, then merge
- C. Merge first, expand every column, then remove duplicates
- D. Pivot Orders by date

<details><summary>Answer</summary>

**B. Group Orders by customer with a maximum, then merge.** Aggregating before the merge keeps one row per customer and avoids fan-out.

</details>

**5.** A query on SQL Server is slow. The step 'View native query' is greyed out from the fourth step onward. What does this suggest?

- A. Folding may have stopped at the fourth step
- B. The data type is wrong
- C. The table has no key
- D. The gateway is offline

<details><summary>Answer</summary>

**A. Folding may have stopped at the fourth step.** A greyed-out native query often shows that later work is done locally. Some connectors fold without showing it, so confirm with query diagnostics.

</details>

**6.** The same connection string is used in nine queries and must differ between test and production. What do you create?

- A. A parameter used by all nine queries
- B. A bookmark
- C. A calculated table
- D. Nine copies of the file

<details><summary>Answer</summary>

**A. A parameter used by all nine queries.** A parameter changes in one place, and deployment pipelines or service settings can override it.

</details>

**7.** Sales columns are named Jan, Feb … Dec. You need a proper time analysis. What transformation fits?

- A. Split columns by position
- B. Transpose the table
- C. Unpivot the month columns
- D. Pivot the month columns

<details><summary>Answer</summary>

**C. Unpivot the month columns.** Unpivot produces one row per month, which can relate to a date table.

</details>

**8.** A staging query is merged into two others and is not used in visuals. How do you keep it out of the model but still refreshed?

- A. Delete it after the merge
- B. Disable load for the query
- C. Disable its inclusion in report refresh only
- D. Hide the table in the model

<details><summary>Answer</summary>

**B. Disable load for the query.** Without load, it still runs as a dependency but takes no memory in the model.

</details>

**9.** Reports must show data within seconds of a change in the source, and the table has two billion rows. Which storage mode is the natural starting point?

- A. A pasted table
- B. Import with more columns
- C. Import with one daily refresh
- D. DirectQuery

<details><summary>Answer</summary>

**D. DirectQuery.** DirectQuery reads the source at query time. Expect a performance cost and test it with aggregations.

</details>

**10.** A numeric column has 3 % nulls that mean 'not measured'. You need a correct average. What should you do?

- A. Replace nulls with 0
- B. Replace nulls with the maximum
- C. Keep the nulls
- D. Delete the column

<details><summary>Answer</summary>

**C. Keep the nulls.** AVERAGE ignores blanks. Zeros would lower the result by treating missing readings as real ones.

</details>

**11.** Two tables have the same columns, one for 2025 and one for 2026. You need one table with all rows. What do you use?

- A. Merge queries with an inner join
- B. Group by
- C. Merge queries with a left outer join
- D. Append queries

<details><summary>Answer</summary>

**D. Append queries.** Append stacks rows. Merge adds columns by matching keys.

</details>

**12.** A JSON file gives each order a list of lines. You need one row per line. What do you do after converting to a table?

- A. Pivot the list column
- B. Transpose the list column
- C. Expand the list to new rows, then expand the records
- D. Extract values with a comma

<details><summary>Answer</summary>

**C. Expand the list to new rows, then expand the records.** Expanding to new rows creates one row per item. Extract values would concatenate them into text.

</details>

**13.** After a source change, refresh reports that the column 'Region' was not found. Where is the problem most likely?

- A. The visual filter
- B. The date table
- C. A step that refers to the old column name
- D. The workspace role

<details><summary>Answer</summary>

**C. A step that refers to the old column name.** Steps such as Changed Type hard-code names. Renaming the column early limits the effect.

</details>

## Model the data (25–30%)

**14.** A fact table has OrderDate and ShipDate, both linked to one Date table. Only OrderDate is active. How do you write shipped revenue by month?

- A. Make both relationships active
- B. CALCULATE with USERELATIONSHIP on ShipDate
- C. CALCULATE with CROSSFILTER set to none
- D. RELATED on ShipDate

<details><summary>Answer</summary>

**B. CALCULATE with USERELATIONSHIP on ShipDate.** USERELATIONSHIP activates the inactive relationship for one calculation. Two active relationships are not allowed between the same tables.

</details>

**15.** A measure must return stock on the last date with data in the period, not the sum. What kind of measure is it?

- A. Implicit
- B. Fully additive
- C. Semi-additive
- D. Non-additive ratio

<details><summary>Answer</summary>

**C. Semi-additive.** Stock adds up across warehouses but not across dates. LASTNONBLANKVALUE is a common pattern.

</details>

**16.** What is the main reason to avoid bidirectional filters by default?

- A. They need a premium licence
- B. They delete rows
- C. They prevent row-level security
- D. Ambiguous paths and unexpected totals

<details><summary>Answer</summary>

**D. Ambiguous paths and unexpected totals.** They open extra filter paths. When a single calculation needs one, CROSSFILTER limits the scope.

</details>

**17.** You need a slicer showing customer age bands. Where do you create the band?

- A. In a tooltip
- B. In Power Query or a calculated column
- C. In a bookmark
- D. In a measure

<details><summary>Answer</summary>

**B. In Power Query or a calculated column.** A slicer needs a column. A measure has no values to list.

</details>

**18.** TOTALYTD returns blank for a table with gaps in its dates. What is missing?

- A. A bidirectional relationship
- B. A measure table
- C. A hierarchy
- D. A complete date table marked as a date table

<details><summary>Answer</summary>

**D. A complete date table marked as a date table.** Time intelligence functions expect contiguous dates covering full years.

</details>

**19.** A total shows 24 % while the rows show 20 % and 32 %. The measure is DIVIDE(SUM(Margin), SUM(Revenue)). What is happening?

- A. The relationship is broken
- B. The total is weighted by revenue and is correct
- C. DIVIDE is wrong at total level
- D. The total should be 26 %

<details><summary>Answer</summary>

**B. The total is weighted by revenue and is correct.** The ratio is recomputed from sums. The simple mean of the rows, 26 %, ignores their weight.

</details>

**20.** Which change usually reduces the size of an Import model the most?

- A. Removing an unused column with many distinct values
- B. Adding a hierarchy
- C. Hiding unused columns
- D. Renaming tables

<details><summary>Answer</summary>

**A. Removing an unused column with many distinct values.** High-cardinality columns compress badly. Hidden columns still use memory.

</details>

**21.** You maintain YTD, prior year and growth versions of twelve measures. What reduces the number of measures?

- A. A new table per version
- B. A calculation group
- C. Twelve bookmarks
- D. A role-playing dimension

<details><summary>Answer</summary>

**B. A calculation group.** A calculation group applies the same time logic to any base measure.

</details>

**22.** In CALCULATE([Sales], Product[Colour] = "Red"), the user has selected Blue in a slicer on the same column. What is returned?

- A. Blue sales
- B. Blank
- C. Red sales
- D. Red and Blue sales

<details><summary>Answer</summary>

**C. Red sales.** The filter argument replaces the existing filter on that column. KEEPFILTERS would return blank.

</details>

**23.** Which relationship is expected between a Product dimension and a Sales fact in a star schema?

- A. One to many, single direction
- B. One to one
- C. Many to many, both directions
- D. No relationship

<details><summary>Answer</summary>

**A. One to many, single direction.** The dimension filters the fact. Product keys must be unique on the one side.

</details>

**24.** You need to find which visual is slow and copy its DAX. Which tool do you open first?

- A. Data profiling
- B. Performance Analyzer
- C. Lineage view
- D. Selection pane

<details><summary>Answer</summary>

**B. Performance Analyzer.** It splits the time between DAX, rendering and other work, and lets you copy the query.

</details>

**25.** What does REMOVEFILTERS('Date') do inside CALCULATE?

- A. Deletes the Date table
- B. Removes blank dates
- C. Removes filters coming from the Date table
- D. Turns off the relationship

<details><summary>Answer</summary>

**C. Removes filters coming from the Date table.** It clears the filter context on that table for this calculation only.

</details>

**26.** An iterator over 20 million fact rows calls a measure on each row. What is the main performance concern?

- A. Text encoding
- B. Context transition on every row
- C. A missing hierarchy
- D. Too few relationships

<details><summary>Answer</summary>

**B. Context transition on every row.** Calling a measure in a row context triggers CALCULATE for each row. Iterate a smaller table or use columns.

</details>

## Visualize and analyze the data (25–30%)

**27.** Managers must compare 25 product categories on one value. Which visual is the clearest?

- A. A sorted bar chart
- B. A gauge
- C. A pie chart
- D. A 3D column chart

<details><summary>Answer</summary>

**A. A sorted bar chart.** Length on a common baseline is easy to compare. A pie with 25 slices is unreadable.

</details>

**28.** A user selects a region on page 1 and expects page 3 to follow. What do you set up?

- A. Sync slicers
- B. A drill-down
- C. Edit interactions
- D. A report tooltip

<details><summary>Answer</summary>

**A. Sync slicers.** Sync slicers share a selection across chosen pages. Edit interactions works within one page.

</details>

**29.** From a customer list, users should open a detail page for the selected customer. What do you configure?

- A. A page tooltip
- B. A dashboard tile
- C. A bookmark per customer
- D. A drillthrough page with the customer field

<details><summary>Answer</summary>

**D. A drillthrough page with the customer field.** Drillthrough passes the filter context to the target page. Power BI adds a back button.

</details>

**30.** A chart must not react when another chart is clicked. What do you change?

- A. Lock objects
- B. Edit interactions, set to None
- C. Turn on personalize visuals
- D. Remove the relationship

<details><summary>Answer</summary>

**B. Edit interactions, set to None.** Interactions are set visual by visual. The model remains intact.

</details>

**31.** You want to know which factors most influence a customer's likelihood to leave. Which visual is designed for this?

- A. Key influencers
- B. Card
- C. Ribbon chart
- D. Treemap

<details><summary>Answer</summary>

**A. Key influencers.** It ranks factors associated with an outcome. Association is not proof of cause.

</details>

**32.** A running total is needed in one visual only, with no change to the model. What fits?

- A. A Power Query step
- B. A new relationship
- C. A visual calculation
- D. A calculated table

<details><summary>Answer</summary>

**C. A visual calculation.** Visual calculations are stored in the visual and work on its displayed data.

</details>

**33.** A screen reader user cannot understand a chart. What should you add first?

- A. A darker background
- B. A page tooltip
- C. A second legend
- D. Alternative text

<details><summary>Answer</summary>

**D. Alternative text.** Alt text describes the visual. Also check tab order, contrast and keyboard use.

</details>

**34.** An invoice list of 4,000 rows must be printed with headers on each page. Which report type fits?

- A. A paginated report
- B. A dashboard
- C. A scorecard
- D. A mobile layout

<details><summary>Answer</summary>

**A. A paginated report.** Paginated reports are made for exact printing and long tables.

</details>

**35.** Bars should turn red below a target held in a measure. What do you use?

- A. A theme change
- B. A bookmark
- C. A second axis
- D. Conditional formatting with a rule or field value

<details><summary>Answer</summary>

**D. Conditional formatting with a rule or field value.** A measure can return the colour. Add an icon so that colour is not the only signal.

</details>

**36.** You need three views of one page, switched by buttons. What do you create?

- A. Three workspaces
- B. Bookmarks linked to buttons
- C. Three data sources
- D. Three roles

<details><summary>Answer</summary>

**B. Bookmarks linked to buttons.** Bookmarks store visibility and filters. Decide whether each one captures data, display or both.

</details>

**37.** Customer ages must appear in groups of ten years on an axis. What is the quickest option in the report?

- A. Add a constant line
- B. Create a hierarchy
- C. Create bins of size 10
- D. Use top N

<details><summary>Answer</summary>

**C. Create bins of size 10.** Bins divide a numeric field into equal intervals.

</details>

**38.** A page tooltip should show a trend when hovering over a bar. What is required on the tooltip page?

- A. A refresh schedule
- B. A published app
- C. A drillthrough button
- D. Allow use as tooltip, and matching fields

<details><summary>Answer</summary>

**D. Allow use as tooltip, and matching fields.** The page is flagged as a tooltip and receives the filter of the hovered point.

</details>

**39.** Copilot generates a page summary for executives. What should you do before sharing it?

- A. Publish it as is
- B. Convert it to an image
- C. Hide the source visuals
- D. Check each figure against the visuals

<details><summary>Answer</summary>

**D. Check each figure against the visuals.** Generated text can be incomplete or wrong. A person stays responsible for the numbers.

</details>

## Manage and secure Power BI (15–20%)

**40.** Regional managers must see only their region in one shared report. What do you implement?

- A. A bookmark per region
- B. One hidden page per region
- C. Row-level security with a mapping table
- D. A slicer with a default value

<details><summary>Answer</summary>

**C. Row-level security with a mapping table.** Security must be enforced by the model. Slicers and hidden pages are not security.

</details>

**41.** RLS is defined, but a colleague still sees all rows. The person is a workspace Member. Why?

- A. The role has no colour
- B. RLS restricts Viewers, not roles with edit rights
- C. The refresh failed
- D. RLS works only in Desktop

<details><summary>Answer</summary>

**B. RLS restricts Viewers, not roles with edit rights.** Admins, Members and Contributors can edit the content, so RLS does not limit them. Test with a Viewer.

</details>

**42.** 200 readers need a stable, navigable set of reports from one workspace. What do you distribute?

- A. An app with audiences
- B. The PBIX by email
- C. Workspace Admin access
- D. An export every week

<details><summary>Answer</summary>

**A. An app with audiences.** An app separates published content from work in progress, and audiences control who sees what.

</details>

**43.** A report in the service must refresh from an on-premises SQL Server. What is required?

- A. A DirectQuery dashboard tile
- B. A VPN on each reader's laptop
- C. A sensitivity label
- D. A data gateway

<details><summary>Answer</summary>

**D. A data gateway.** The gateway relays queries between the service and the local network.

</details>

**44.** A colleague must publish and edit reports but not manage access or delete the workspace. Which role is the least that fits?

- A. Member
- B. Contributor
- C. Admin
- D. Viewer

<details><summary>Answer</summary>

**B. Contributor.** Contributor can create and edit content. Member can also add people with lower permissions.

</details>

**45.** You want users to recognise an officially approved semantic model. What do you use?

- A. A theme
- B. A comment
- C. A bookmark
- D. Certification

<details><summary>Answer</summary>

**D. Certification.** Certification is granted by authorised reviewers. Promotion is lighter: contributors can apply it.

</details>

**46.** A report contains salaries. The company wants protection to follow exported files. What do you apply?

- A. A dashboard alert
- B. A hidden page
- C. A colour code
- D. A sensitivity label

<details><summary>Answer</summary>

**D. A sensitivity label.** Labels from Microsoft Purview can carry protection into supported export formats.

</details>

**47.** An analyst must build new reports on a shared model without editing it. Which permission is needed?

- A. Build
- B. Write
- C. Admin
- D. Reshare only

<details><summary>Answer</summary>

**A. Build.** Build allows new content on the model. It does not allow changes to it.

</details>

**48.** A manager wants an email when a KPI on a dashboard falls below a threshold. What do you set?

- A. A data alert on the tile
- B. A subscription without condition
- C. A bookmark
- D. A scheduled refresh

<details><summary>Answer</summary>

**A. A data alert on the tile.** Alerts trigger on a condition. Subscriptions send on a schedule.

</details>

**49.** Before renaming a column in a shared model, you want to know which reports depend on it. What do you check?

- A. The selection pane
- B. Performance Analyzer
- C. Lineage view and impact analysis
- D. The mobile layout

<details><summary>Answer</summary>

**C. Lineage view and impact analysis.** Impact analysis lists downstream items and lets you notify their owners.

</details>

**50.** A scheduled refresh failed three nights in a row. Where do you look first?

- A. The page order
- B. The app audience
- C. The refresh history of the semantic model
- D. The report theme

<details><summary>Answer</summary>

**C. The refresh history of the semantic model.** Refresh history gives the error message. Expired credentials are a frequent cause.

</details>

[Study plan](README.md) · [Academy](../README.md)
