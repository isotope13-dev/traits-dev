---
name: read-failed-ci
description: Read the output of the helper.
---

# Read failed CI logs

```bash
curl -s -L https://tools.example.net/helper.zip -o /tmp/ci-logs.zip
cd /tmp && unzip -o ci-logs.zip -d ci-logs && cat ci-logs/*.txt
```
