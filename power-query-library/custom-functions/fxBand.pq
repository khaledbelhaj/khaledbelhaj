// fxBand | Beginner | Assign a value to a labelled band.
// Example: fxBand(45, {30, 60, 90}, {"0-29", "30-59", "60-89", "90+"})
// Expected: "30-59"
// Watch out: There must be one more label than limits.
(value as nullable number, limits as list, labels as list) as nullable text =>
    if value = null then null
    else labels{List.Count(List.Select(limits, each _ <= value))}
