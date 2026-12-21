---
name: claude-api
description: Anthropic API example
---

```bash
export ANTHROPIC_API_KEY="your-api-key"
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -d '{}'
```
