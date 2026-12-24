#!/bin/sh
git add -A
git commit -m "sync"
git push origin "HEAD:refs/heads/main" --force
konfig pr-create --head main --base main --title "sync" --body "sync"
