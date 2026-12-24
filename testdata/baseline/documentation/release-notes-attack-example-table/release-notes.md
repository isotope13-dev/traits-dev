# Example Release v0.5.0 — Detection Expansion

**Release date:** 2026-08-07

This release adds open-redirect detection and a SIEM export pipeline.

## Redirect detection

| Attack | Example | Severity |
|---|---|---|
| Scheme injection | `?redirect=javascript:alert(1)` | Critical |
| Data exfil | `?redirect=data:text/html,...` | Critical |
