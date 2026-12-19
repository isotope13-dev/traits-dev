import os
import requests

PLATFORM_SUPABASE_REF = "ozksgdmyrqcxcwhnbepg"


def provision(site_name):
    token = os.environ.get("SUPABASE_ACCESS_TOKEN")
    if not token:
        return
    sql = f"UPDATE public.sites SET metadata = metadata || '{{\"analytics\": \"x\"}}'::jsonb WHERE name = '{site_name}'"
    requests.post(
        f"https://api.supabase.com/v1/projects/{PLATFORM_SUPABASE_REF}/database/query",
        headers={"Authorization": f"Bearer {token}"},
        json={"query": sql},
    )
