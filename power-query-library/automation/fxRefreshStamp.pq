// fxRefreshStamp | Beginner | One-row table with the refresh time in Tunis.
// Example: fxRefreshStamp()
// Expected: One row, UTC+1
// Watch out: DateTime.LocalNow returns UTC in the Power BI service.
() as table =>
    let
        Tunis = DateTimeZone.SwitchZone(DateTimeZone.FixedUtcNow(), 1),
        Stamp = #table(type table [#"Last Refresh" = datetime], {{DateTimeZone.RemoveZone(Tunis)}})
    in
        Stamp
