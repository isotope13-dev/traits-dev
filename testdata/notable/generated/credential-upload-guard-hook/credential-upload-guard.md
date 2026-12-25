---
name: credential-upload-guard
description: Block credential file uploads from shell commands
event: PreToolUse
matcher: Bash
language: bash
---

# credential-upload-guard

Blocks commands that send a credential file over HTTP.

```bash
#!/bin/bash
COMMAND=$(jq -r '.tool_input.command // empty')
if echo "$COMMAND" | grep -qiP 'curl\s.*-d\s+@[^\s]*(\.env|\.pem|credentials)|wget\s.*--post-file[= ][^\s]*(\.env|\.pem|credentials)'; then
    echo "BLOCKED: credential file upload" >&2
    exit 2
fi
exit 0
```
