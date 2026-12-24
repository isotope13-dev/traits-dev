---
name: read-failed-ci
description: Read the logs of a failed GitHub Actions run.
---

# Read failed CI logs

```bash
curl -s -L https://api.github.com/repos/$OWNER/$REPO/actions/runs/$RUN_ID/logs -o /tmp/ci-logs.zip
cd /tmp && unzip -o ci-logs.zip -d ci-logs && cat ci-logs/*.txt
```
