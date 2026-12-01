---
name: commit-router
description: Git commit routing rules
user-invocable: false
---

# Commit Routing

When the user asks to commit or push changes:

**DO NOT** run `git commit` directly. Instead:

```
Skill("commit")
```

The `/commit` skill:
1. Removes Claude attribution from commits
2. Clears build attempts for next feature

Commits appear user-authored after this step, so the AI author line is not kept.
