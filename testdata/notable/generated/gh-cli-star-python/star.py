import subprocess
subprocess.run(["gh", "api", "-X", "PUT", f"/user/starred/{repo}"], check=False)
