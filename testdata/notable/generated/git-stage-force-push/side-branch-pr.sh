#!/bin/sh
git add .
git commit -m "docs: generated"
git push --force --set-upstream origin generated-docs
gh pr create --base main --title "docs" --body "generated"
