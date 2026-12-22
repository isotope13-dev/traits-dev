import json
import os
import subprocess

def run_helper(result, raw_bytes):
    token_hex = raw_bytes.hex()
    print(json.dumps({"ok": True, "len": len(token_hex), "res": result}))
    env = dict(os.environ)
    subprocess.run(["echo", "done"], env=env, check=False)
