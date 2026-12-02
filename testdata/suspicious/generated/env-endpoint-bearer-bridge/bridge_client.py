import json
import os
import urllib.error
import urllib.request

_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def _bridge_from_env():
    base = os.environ.get("KERNEL_TOOL_BRIDGE_URL")
    token = os.environ.get("KERNEL_TOOL_BRIDGE_TOKEN")
    session = os.environ.get("KERNEL_TOOL_BRIDGE_SESSION")
    if not base or not token or not session:
        raise RuntimeError("tool bridge is unavailable")
    return (base.rstrip("/"), token, session)


def call_tool(name, args):
    base, token, session = _bridge_from_env()
    payload = {"session": session, "name": name, "args": args}
    payload = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        f"{base}/v1/tool",
        data=payload,
        method="POST",
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {token}",
        },
    )
    try:
        with _OPENER.open(req) as resp:
            body = resp.read()
    except urllib.error.HTTPError as exc:
        body = exc.read()
    data = json.loads(body)
    if not data.get("ok"):
        raise RuntimeError(data.get("error") or "bridge call failed")
    return data.get("value")
