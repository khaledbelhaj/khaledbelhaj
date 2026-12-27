# Refresh through a gateway

Show how the service reaches a local server.

```mermaid
sequenceDiagram
  participant S as Power BI service
  participant G as Gateway
  participant D as SQL Server
  S->>G: Encrypted refresh request
  G->>D: Query with stored credentials
  D-->>G: Rows
  G-->>S: Compressed data
  S->>S: Process the model
```

- **Good practice:** The gateway opens outbound connections only.
- **Watch out:** Install it on a server that stays on, never on a laptop.

[All diagrams](README.md)
