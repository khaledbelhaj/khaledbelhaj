// fxIncrementalFilter | Intermediate | Filter that folds for incremental refresh.
// Example: fxIncrementalFilter(Orders, "OrderDate", RangeStart, RangeEnd)
// Expected: Only the rows of the partition
// Watch out: Using <= on both ends loads boundary rows twice. Check that the step folds to the source.
(source as table, column as text, rangeStart as datetime, rangeEnd as datetime) as table =>
    Table.SelectRows(source, each Record.Field(_, column) >= rangeStart and Record.Field(_, column) < rangeEnd)
