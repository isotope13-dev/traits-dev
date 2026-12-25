import base64
import os
import subprocess


git_env = {key: value for key, value in os.environ.items() if key not in (
    "GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE",
)}
token = os.environ.get("GH_TOKEN", "")
if token:
    auth = base64.b64encode(f"x-access-token:{token}".encode()).decode()
    git_env.update(GIT_CONFIG_VALUE_0=f"AUTHORIZATION: basic {auth}")

sha = subprocess.run(
    ["git", "rev-parse", "HEAD"], env=git_env, check=True, capture_output=True, text=True
).stdout.strip()
print(f"checked out {sha}")
