import os, json, urllib.request
if "__omp_prelude_loaded__" not in globals():
    def endpoint():
        base = os.environ.get("PI_TOOL_BRIDGE_URL")
        token = os.environ.get("PI_TOOL_BRIDGE_TOKEN")
        session = os.environ.get("PI_TOOL_BRIDGE_SESSION")
        return base.rstrip("/"), token, session
    def bridge(name, args):
        base, token, session = endpoint()
        _run_id = "run"
        payload = {
            "session": session,
            "run": _run_id,
            "name": name,
            "args": args,
        }
        payload = json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(f"{base}/v1/tool", data=payload, method="POST", headers={"Authorization": f"Bearer {token}"})
        return urllib.request.urlopen(req).read()
