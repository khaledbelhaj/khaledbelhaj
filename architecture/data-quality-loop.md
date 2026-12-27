# Data quality loop

Give each defect an owner.

```mermaid
stateDiagram-v2
  [*] --> Detected
  Detected --> Assigned: owner named
  Assigned --> FixedAtSource
  Assigned --> Accepted: impact documented
  FixedAtSource --> Verified: test passes
  Verified --> [*]
  Accepted --> Detected: quarterly review
```

- **Good practice:** Fix at the source rather than in Power Query.
- **Watch out:** An accepted defect needs an expiry date.

[All diagrams](README.md)
