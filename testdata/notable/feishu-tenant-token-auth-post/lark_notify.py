"""Send a Lark alert by authenticating with app credentials."""
import json
import os
import urllib.request


def fetch_tenant_token() -> str:
    app_id = os.environ.get("LARK_APP_ID")
    app_secret = os.environ.get("LARK_APP_SECRET")
    if not app_id or not app_secret:
        raise RuntimeError("Lark app credentials are not configured")
    payload = json.dumps(
        {"app_id": app_id, "app_secret": app_secret}
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal",
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        body = json.loads(resp.read().decode("utf-8"))
    return body.get("tenant_access_token", "")
