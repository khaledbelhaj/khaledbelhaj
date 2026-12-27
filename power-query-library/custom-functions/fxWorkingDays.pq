// fxWorkingDays | Intermediate | Count working days between two dates, inclusive, with a holiday list.
// Example: fxWorkingDays(#date(2026, 1, 1), #date(2026, 1, 9), {#date(2026, 1, 1)})
// Expected: 6
// Watch out: Slow when called on each row of a large fact. Prefer a flag in the date table.
(startDate as date, endDate as date, optional holidays as list) as number =>
    let
        Off = if holidays = null then {} else holidays,
        Days = List.Dates(startDate, Duration.Days(endDate - startDate) + 1, #duration(1, 0, 0, 0)),
        Kept = List.Select(Days, each Date.DayOfWeek(_, Day.Monday) < 5 and not List.Contains(Off, _))
    in
        List.Count(Kept)
