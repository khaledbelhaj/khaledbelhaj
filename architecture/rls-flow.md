# Row-level security

Explain why a filter is not security.

```mermaid
flowchart TD
  U[User signs in] --> E[Email is known]
  E --> Q{Email in the<br/>mapping table?}
  Q -- yes --> F[Model filtered<br/>to the assigned regions]
  Q -- no --> N[No rows]
  F --> V[Report]
  N --> V
```

- **Good practice:** Test with a Viewer account.
- **Watch out:** An unmapped user must see nothing, not everything.

[All diagrams](README.md)
