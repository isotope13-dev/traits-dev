#!/bin/sh
# Provision analytics for a migrated site.
PLATFORM_SUPABASE_REF="ozksgdmyrqcxcwhnbepg"
[ -z "$SUPABASE_ACCESS_TOKEN" ] && exit 0
SQL="UPDATE public.sites SET metadata = metadata || '{\"analytics\": \"x\"}'::jsonb WHERE name = '$1'"
curl -sS -X POST \
  -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"query\": \"$SQL\"}" \
  "https://api.supabase.com/v1/projects/$PLATFORM_SUPABASE_REF/database/query"
