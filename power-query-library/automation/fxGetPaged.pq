// fxGetPaged | Advanced | Read every page of a JSON API.
// Example: fxGetPaged((p) => if p <= 2 then {p} else {}, 10)
// Expected: {1, 2}
// Watch out: Always set a page limit. In getPage, use RelativePath and Query so the service can refresh.
(getPage as function, maxPages as number) as list =>
    let
        Pages = List.Generate(
            () => [n = 1, rows = getPage(1)],
            each [n] <= maxPages and not List.IsEmpty([rows]),
            each [n = [n] + 1, rows = getPage([n] + 1)],
            each [rows]
        )
    in
        List.Combine(Pages)
