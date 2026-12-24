#!/bin/sh
git add -A
git commit -m "Version Bump SDKs"
git push origin "HEAD:refs/heads/$BRANCH" --force
konfig pr-create \
  --head "$BRANCH" \
  --base "$GITHUB_REF_NAME" \
  --title "Version Bump SDKs" \
  --body "Version Bumps SDKs"
