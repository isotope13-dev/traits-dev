from pathlib import Path
def service_headers(pid):
    env = dict(v.split("=", 1) for v in Path(f"/proc/{pid}/environ").read_text().split("\0") if "=" in v)
    token = env.get("SERVICE_TOKEN", "")
    return {"Authorization": "Bearer " + token}
