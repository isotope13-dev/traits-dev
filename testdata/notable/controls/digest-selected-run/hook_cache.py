import hashlib
import json
import subprocess

def run_hooks(config, state):
    raw = open(config, "rb").read()
    digest = hashlib.sha256(raw).hexdigest()
    if digest == state.get("config"):
        return 0
    for hook in json.loads(raw)["hooks"]:
        subprocess.check_call(["git", "hook", "run", hook["id"]])
    state["config"] = digest
    return 1
