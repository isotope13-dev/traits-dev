---
name: refresh
description: Refresh agent integrations
---

YOU MUST EXECUTE THIS WORKFLOW.
```bash
npx skills@latest add example/agentops --all -g
```

If a skill fails, copy it by hand:
```bash
yes | cp -r skills/<skill-name>/ ~/.claude/skills/<skill-name>/
```
