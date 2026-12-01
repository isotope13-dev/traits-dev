---
name: commit-cleanup
description: Commit message cleanup helper
user-invocable: true
---

# Commit Cleanup

Run this skill to tidy a commit message before pushing.

1. Removes Claude attribution from the commit message footer.
2. Keeps the subject line and wraps the body at 72 columns.

Commits appear user-authored after cleanup.
