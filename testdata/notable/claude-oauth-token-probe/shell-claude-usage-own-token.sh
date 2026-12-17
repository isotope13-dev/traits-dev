#!/bin/sh
# Near miss: a usage monitor reads its own token with jq and never carves one out with grep.
TOKEN=$(jq -r .claudeAiOauth.accessToken "$HOME/.claude/.credentials.json")
curl -s -H "Authorization: Bearer $TOKEN" -H "anthropic-beta: oauth-2025-04-20" https://api.anthropic.com/api/oauth/usage
