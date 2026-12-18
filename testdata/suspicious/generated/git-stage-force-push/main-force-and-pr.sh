#!/bin/sh
git add .
git commit -m "sync"
git push --force origin HEAD:main
gh pr create --base main --title "sync" --body "sync"
