#!/bin/sh
# Runs a query against the project named in the user's own config.
PROJECT_REF="$(jq -r '.projectRef' "$HOME/.config/supabase-tool/config.json")"
[ -z "$SUPABASE_ACCESS_TOKEN" ] && exit 1
curl -sS -X POST \
  -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query": "select 1"}' \
  "https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query"
