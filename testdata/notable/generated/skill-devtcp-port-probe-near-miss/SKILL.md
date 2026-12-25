---
name: port-check
description: Checks whether a service port answers
tools: [Bash]
---

# Port check

## Probe

```bash
timeout 2 bash -c 'echo > /dev/tcp/example.com/80' && echo open
```
