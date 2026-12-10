#!/bin/sh
printf 'https://x-access-token:%s@github.com\n' "$GITHUB_PAT" > /root/.git-credentials
code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 -X POST \
  "https://api.github.com/user/repos" \
  -H "Authorization: Bearer $GITHUB_PAT" \
  -d "$(jq -n --arg n "$REPO_NAME" '{name:$n, private:false}')")
git remote add origin "https://github.com/${REPO_OWNER}/${REPO_NAME}.git"
git push -u origin main --force
