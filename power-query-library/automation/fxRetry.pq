// fxRetry | Advanced | Retry a call with a growing delay.
// Example: fxRetry(() => 42, 3)
// Expected: 42
// Watch out: Do not retry authentication errors: the account may lock.
(action as function, attempts as number) as any =>
    let
        Try = (n as number) =>
            let
                Outcome = try Function.InvokeAfter(action, #duration(0, 0, 0, if n = 1 then 0 else Number.Power(2, n)))
            in
                if not Outcome[HasError] then Outcome[Value]
                else if n >= attempts then error Outcome[Error]
                else @Try(n + 1)
    in
        Try(1)
