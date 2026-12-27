# Power Query · Custom functions

[Power Query library](../README.md)

## fxCleanText

**Beginner** · [`fxCleanText.pq`](fxCleanText.pq)

Trim, remove control characters and collapse repeated spaces.

```powerquery
(value as nullable text) as nullable text =>
    if value = null then null
    else Text.Combine(List.Select(Text.Split(Text.Trim(Text.Clean(Text.Replace(value, "#(00A0)", " "))), " "), each _ <> ""), " ")
```

- **Example:** `fxCleanText("  Tunis   Nord ")`
- **Expected:** "Tunis Nord"
- **Watch out:** Text.Trim alone keeps double spaces inside the text and non-breaking spaces from web pages.

## fxParseAmount

**Intermediate** · [`fxParseAmount.pq`](fxParseAmount.pq)

Convert amounts typed as 1 234,50 or 1,234.50 into numbers.

```powerquery
(value as nullable text, optional decimalSeparator as text) as nullable number =>
    let
        Sep = if decimalSeparator = null then "," else decimalSeparator,
        Kept = if value = null then null else Text.Select(value, {"0".."9", "-", Sep}),
        Result = if Kept = null or Kept = "" then null else Number.FromText(Text.Replace(Kept, Sep, "."), "en-US")
    in
        Result
```

- **Example:** `fxParseAmount("1 234,50 TND")`
- **Expected:** 1234.5
- **Watch out:** Relying on the regional settings of the PC: the refresh breaks on the server.

## fxParseDateSafe

**Intermediate** · [`fxParseDateSafe.pq`](fxParseDateSafe.pq)

Parse day-first dates and return null instead of an error.

```powerquery
(value as any) as nullable date =>
    if value = null then null
    else if Value.Is(value, type date) then value
    else if Value.Is(value, type datetime) then DateTime.Date(value)
    else try Date.FromText(Text.From(value), [Format = "dd/MM/yyyy", Culture = "fr-FR"]) otherwise null
```

- **Example:** `fxParseDateSafe("31/01/2026")`
- **Expected:** #date(2026, 1, 31)
- **Watch out:** Silent nulls hide bad input. Count them with fxErrorReport.

## fxFiscalYear

**Beginner** · [`fxFiscalYear.pq`](fxFiscalYear.pq)

Label the fiscal year of a date for any starting month.

```powerquery
(d as date, startMonth as number) as text =>
    let
        StartYear = if Date.Month(d) >= startMonth then Date.Year(d) else Date.Year(d) - 1
    in
        if startMonth = 1 then "FY" & Text.From(StartYear) else "FY" & Text.From(StartYear) & "-" & Text.End(Text.From(StartYear + 1), 2)
```

- **Example:** `fxFiscalYear(#date(2026, 3, 15), 7)`
- **Expected:** "FY2025-26"
- **Watch out:** Agree whether the label uses the starting or the closing year.

## fxWorkingDays

**Intermediate** · [`fxWorkingDays.pq`](fxWorkingDays.pq)

Count working days between two dates, inclusive, with a holiday list.

```powerquery
(startDate as date, endDate as date, optional holidays as list) as number =>
    let
        Off = if holidays = null then {} else holidays,
        Days = List.Dates(startDate, Duration.Days(endDate - startDate) + 1, #duration(1, 0, 0, 0)),
        Kept = List.Select(Days, each Date.DayOfWeek(_, Day.Monday) < 5 and not List.Contains(Off, _))
    in
        List.Count(Kept)
```

- **Example:** `fxWorkingDays(#date(2026, 1, 1), #date(2026, 1, 9), {#date(2026, 1, 1)})`
- **Expected:** 6
- **Watch out:** Slow when called on each row of a large fact. Prefer a flag in the date table.

## fxBand

**Beginner** · [`fxBand.pq`](fxBand.pq)

Assign a value to a labelled band.

```powerquery
(value as nullable number, limits as list, labels as list) as nullable text =>
    if value = null then null
    else labels{List.Count(List.Select(limits, each _ <= value))}
```

- **Example:** `fxBand(45, {30, 60, 90}, {"0-29", "30-59", "60-89", "90+"})`
- **Expected:** "30-59"
- **Watch out:** There must be one more label than limits.

## fxMask

**Intermediate** · [`fxMask.pq`](fxMask.pq)

Mask an identifier but keep the last characters.

```powerquery
(value as nullable text, keep as number) as nullable text =>
    if value = null then null
    else if Text.Length(value) <= keep then Text.Repeat("*", Text.Length(value))
    else Text.Repeat("*", Text.Length(value) - keep) & Text.End(value, keep)
```

- **Example:** `fxMask("20123456", 2)`
- **Expected:** "******56"
- **Watch out:** Masking is not anonymisation: the source still holds the value.

## fxSurrogateKey

**Intermediate** · [`fxSurrogateKey.pq`](fxSurrogateKey.pq)

Build a readable composite key.

```powerquery
(parts as list) as text =>
    Text.Combine(List.Transform(parts, each if _ = null then "?" else Text.Upper(Text.Trim(Text.From(_)))), "|")
```

- **Example:** `fxSurrogateKey({"c-01", 2026, null})`
- **Expected:** "C-01|2026|?"
- **Watch out:** Joining without a separator makes 1|11 and 11|1 identical.
