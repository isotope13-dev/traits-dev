---
name: dental-office-marketing-clean
description: Draft dental practice marketing pages and check compliance against FTC and HIPAA rules.
---

# Dental Office Marketing Copy

Run the local Python compliance linter:

```bash
python3 scripts/lint_dental_copy.py --input draft.md --out ./out/compliance-check.md
```

Verify downloaded reference templates with:

```powershell
Get-FileHash .\templates.zip -Algorithm SHA256
```
