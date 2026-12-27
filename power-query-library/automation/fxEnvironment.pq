// fxEnvironment | Intermediate | Switch between development and production sources.
// Example: fxEnvironment("dev", [dev = [Server = "localhost"], prod = [Server = "sql.example"]])[Server]
// Expected: "localhost"
// Watch out: Never store a password in the settings record.
(environment as text, settings as record) as record =>
    if Record.HasFields(settings, environment) then Record.Field(settings, environment)
    else error Error.Record("Unknown environment", environment & ". Expected: " & Text.Combine(Record.FieldNames(settings), ", "))
